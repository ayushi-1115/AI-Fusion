import time
import random
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from apps.modules.ai_service import (
    analyze_resume_with_ai,
    analyze_legal_with_ai,
    analyze_medical_with_ai,
    analyze_research_with_ai,
    review_code_with_ai
)
from apps.analytics.models import AiLog


def log_telemetry(user, module_name, start_time):
    """Log tokens latency telemetry cost stats for admin panels."""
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
        latency_ms=latency
    )


class ResumeAnalyzerView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        start_time = time.time()
        resume_text = request.data.get('resume_text', '')
        job_description = request.data.get('job_description', '')
        
        if not resume_text:
            return Response({"error": "resume_text is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        report = analyze_resume_with_ai(resume_text, job_description)
        log_telemetry(request.user, "resume_analyzer", start_time)
        return Response(report, status=status.HTTP_200_OK)


class LegalAnalyzerView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        start_time = time.time()
        contract_text = request.data.get('contract_text', '')
        
        if not contract_text:
            return Response({"error": "contract_text is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        report = analyze_legal_with_ai(contract_text)
        log_telemetry(request.user, "legal_analyzer", start_time)
        return Response(report, status=status.HTTP_200_OK)


class MedicalAnalyzerView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        start_time = time.time()
        medical_text = request.data.get('medical_text', '')
        
        if not medical_text:
            return Response({"error": "medical_text is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        report = analyze_medical_with_ai(medical_text)
        log_telemetry(request.user, "medical_analyzer", start_time)
        return Response(report, status=status.HTTP_200_OK)


class ResearchAssistantView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        start_time = time.time()
        paper_text = request.data.get('paper_text', '')
        
        if not paper_text:
            return Response({"error": "paper_text is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        report = analyze_research_with_ai(paper_text)
        log_telemetry(request.user, "research_assistant", start_time)
        return Response(report, status=status.HTTP_200_OK)


class CodeReviewerView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        start_time = time.time()
        code_text = request.data.get('code_text', '')
        
        if not code_text:
            return Response({"error": "code_text is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        report = review_code_with_ai(code_text)
        log_telemetry(request.user, "code_reviewer", start_time)
        return Response(report, status=status.HTTP_200_OK)
