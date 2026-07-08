import os
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.core.files.storage import FileSystemStorage

from apps.documents.models import Document
from apps.documents.tasks import index_document_task


class DocumentUploadView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """List all uploaded files metadata for current user."""
        docs = Document.objects.filter(user=request.user).order_by('-created_at')
        data = [{
            "id": d.id,
            "name": d.name,
            "file_url": d.file_url,
            "file_type": d.file_type,
            "file_size": d.file_size,
            "status": d.status,
            "created_at": d.created_at
        } for d in docs]
        return Response(data, status=status.HTTP_200_OK)

    def post(self, request):
        """Upload, validate, and index document."""
        uploaded_file = request.FILES.get('file')
        if not uploaded_file:
            return Response({"error": "No file uploaded"}, status=status.HTTP_400_BAD_REQUEST)

        # 1. Extract and validate extension
        name, ext = os.path.splitext(uploaded_file.name.lower())
        clean_ext = ext.replace('.', '')
        
        valid_extensions = ['pdf', 'docx', 'csv', 'xlsx', 'pptx', 'jpg', 'png']
        if clean_ext not in valid_extensions:
            return Response({
                "error": f"Invalid extension {ext}. Supported types: PDF, DOCX, CSV, XLSX, PPTX, JPG, PNG"
            }, status=status.HTTP_400_BAD_REQUEST)

        # 2. File size validation (max 25MB)
        if uploaded_file.size > 25 * 1024 * 1024:
            return Response({"error": "File size exceeds 25MB threshold limit"}, status=status.HTTP_400_BAD_REQUEST)

        # 3. Store file (supports Cloudinary storage with local fallback)
        import cloudinary.uploader
        
        try:
            if settings.CLOUDINARY_STORAGE.get('CLOUD_NAME'):
                upload_res = cloudinary.uploader.upload(uploaded_file, resource_type="raw")
                file_url = upload_res.get('secure_url')
                fs = FileSystemStorage()
                saved_name = fs.save(uploaded_file.name, uploaded_file)
            else:
                fs = FileSystemStorage()
                saved_name = fs.save(uploaded_file.name, uploaded_file)
                file_url = fs.url(saved_name)
        except Exception:
            fs = FileSystemStorage()
            saved_name = fs.save(uploaded_file.name, uploaded_file)
            file_url = fs.url(saved_name)

        # Determine mapped file type
        file_type = 'pdf'
        if clean_ext in ['jpg', 'png']:
            file_type = 'image'
        elif clean_ext == 'xlsx':
            file_type = 'xlsx'
        elif clean_ext == 'csv':
            file_type = 'csv'
        elif clean_ext == 'docx':
            file_type = 'docx'
        elif clean_ext == 'pptx':
            file_type = 'pptx'

        # 4. Save to Database (status is 'pending' before background tasks pick it up)
        doc = Document.objects.create(
            user=request.user,
            name=uploaded_file.name,
            file_url=file_url,
            file_type=file_type,
            file_size=uploaded_file.size,
            status='pending'
        )

        # 5. Trigger asynchronous RAG Indexation
        full_path = fs.path(saved_name)
        index_document_task.delay(str(doc.id), full_path)


        return Response({
            "id": doc.id,
            "name": doc.name,
            "file_url": doc.file_url,
            "file_type": doc.file_type,
            "status": doc.status,
            "created_at": doc.created_at
        }, status=status.HTTP_201_CREATED)
