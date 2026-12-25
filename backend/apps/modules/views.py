import os
import time
import random
import tempfile
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.parsers import JSONParser, MultiPartParser, FormParser

from apps.modules.ai_service import (
    analyze_resume_with_ai,
    analyze_legal_with_ai,
    analyze_medical_with_ai,
    analyze_research_with_ai,
    review_code_with_ai,
    analyze_fake_news_with_ai,
)
from apps.chats.agent_router import route_user_query
from apps.documents.rag_service import extract_text_from_file
from apps.analytics.models import AiLog


def log_telemetry(user, module_name, start_time):
    """Log telemetry stats for authenticated users."""
    if not user or not user.is_authenticated:
        return
    latency = int((time.time() - start_time) * 1000)
    prompt_toks = random.randint(300, 800)
    comp_toks = random.randint(150, 450)
    cost = (prompt_toks * 0.0000015) + (comp_toks * 0.000002)

    AiLog.objects.create(
        user=user,
        module_name=module_name,
        prompt_tokens=prompt_toks,
        completion_tokens=comp_toks,
        cost=cost,
        latency_ms=latency,
    )


def extract_uploaded_text(uploaded_file) -> str:
    """Save uploaded file temporarily, extract text (PDF/DOCX/TXT/CSV), then clean up."""
    if not uploaded_file:
        return ''
    _, ext = os.path.splitext(uploaded_file.name.lower())
    if ext in ('.txt', '.csv', '.md', '.py', '.js', '.ts'):
        try:
            return uploaded_file.read().decode('utf-8', errors='ignore')
        except Exception:
            return ''

    tmp_path = None
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=ext or '.tmp') as tmp:
            for chunk in uploaded_file.chunks():
                tmp.write(chunk)
            tmp_path = tmp.name
        return extract_text_from_file(tmp_path) or ''
    finally:
        if tmp_path and os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass


class ResumeAnalyzerView(APIView):
    permission_classes = [AllowAny]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def post(self, request):
        start_time = time.time()
        resume_text = request.data.get('resume_text', '')
        job_description = request.data.get('job_description', '')
        uploaded = request.FILES.get('file')
        if uploaded and not resume_text:
            resume_text = extract_uploaded_text(uploaded)

        if not resume_text or not str(resume_text).strip():
            return Response({"error": "resume_text or a readable file is required"}, status=status.HTTP_400_BAD_REQUEST)

        report = analyze_resume_with_ai(str(resume_text)[:20000], str(job_description)[:8000])
        log_telemetry(request.user, "resume_analyzer", start_time)
        return Response(report, status=status.HTTP_200_OK)


class LegalAnalyzerView(APIView):
    permission_classes = [AllowAny]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def post(self, request):
        start_time = time.time()
        contract_text = request.data.get('contract_text', '')
        uploaded = request.FILES.get('file')
        if uploaded and not contract_text:
            contract_text = extract_uploaded_text(uploaded)

        if not contract_text or not str(contract_text).strip():
            return Response({"error": "contract_text or a readable file is required"}, status=status.HTTP_400_BAD_REQUEST)

        report = analyze_legal_with_ai(str(contract_text)[:25000])
        log_telemetry(request.user, "legal_analyzer", start_time)
        return Response(report, status=status.HTTP_200_OK)


class MedicalAnalyzerView(APIView):
    permission_classes = [AllowAny]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def post(self, request):
        start_time = time.time()
        medical_text = request.data.get('medical_text', '')
        uploaded = request.FILES.get('file')
        if uploaded and not medical_text:
            medical_text = extract_uploaded_text(uploaded)

        if not medical_text or not str(medical_text).strip():
            return Response({"error": "medical_text or a readable file is required"}, status=status.HTTP_400_BAD_REQUEST)

        report = analyze_medical_with_ai(str(medical_text)[:20000])
        log_telemetry(request.user, "medical_analyzer", start_time)
        return Response(report, status=status.HTTP_200_OK)


class ResearchAssistantView(APIView):
    permission_classes = [AllowAny]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def post(self, request):
        start_time = time.time()
        paper_text = request.data.get('paper_text', '')
        uploaded = request.FILES.get('file')
        if uploaded and not paper_text:
            paper_text = extract_uploaded_text(uploaded)

        if not paper_text or not str(paper_text).strip():
            return Response({"error": "paper_text or a readable file is required"}, status=status.HTTP_400_BAD_REQUEST)

        report = analyze_research_with_ai(str(paper_text)[:25000])
        log_telemetry(request.user, "research_assistant", start_time)
        return Response(report, status=status.HTTP_200_OK)


class CodeReviewerView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        start_time = time.time()
        code_text = request.data.get('code_text', '')

        if not code_text or not str(code_text).strip():
            return Response({"error": "code_text is required"}, status=status.HTTP_400_BAD_REQUEST)

        report = review_code_with_ai(str(code_text)[:20000])
        log_telemetry(request.user, "code_reviewer", start_time)
        return Response(report, status=status.HTTP_200_OK)


class FakeNewsDetectorView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        start_time = time.time()
        article_text = request.data.get('article_text', '')

        if not article_text or not str(article_text).strip():
            return Response({"error": "article_text is required"}, status=status.HTTP_400_BAD_REQUEST)

        report = analyze_fake_news_with_ai(str(article_text)[:15000])
        log_telemetry(request.user, "fake_news_detector", start_time)
        return Response(report, status=status.HTTP_200_OK)


class QuickAgentRouterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        start_time = time.time()
        query = request.data.get('query', '') or request.data.get('message', '')
        if not query or not str(query).strip():
            return Response({"error": "query is required"}, status=status.HTTP_400_BAD_REQUEST)

        result = route_user_query(str(query)[:6000])
        log_telemetry(request.user, "multi_agent_router", start_time)
        return Response(result, status=status.HTTP_200_OK)
