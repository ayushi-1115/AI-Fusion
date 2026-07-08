from django.urls import path
from apps.modules.views import (
    ResumeAnalyzerView,
    LegalAnalyzerView,
    MedicalAnalyzerView,
    ResearchAssistantView,
    CodeReviewerView
)
from apps.modules.billing import StripeCheckoutView

urlpatterns = [
    path('resume-analyzer/', ResumeAnalyzerView.as_view(), name='resume_analyzer'),
    path('legal-analyzer/', LegalAnalyzerView.as_view(), name='legal_analyzer'),
    path('medical-analyzer/', MedicalAnalyzerView.as_view(), name='medical_analyzer'),
    path('research-assistant/', ResearchAssistantView.as_view(), name='research_assistant'),
    path('code-reviewer/', CodeReviewerView.as_view(), name='code_reviewer'),
    path('billing/checkout/', StripeCheckoutView.as_view(), name='stripe_checkout'),
]
