from django.urls import path
from apps.documents.views import DocumentUploadView

urlpatterns = [
    path('', DocumentUploadView.as_view(), name='documents_list_upload'),
]
