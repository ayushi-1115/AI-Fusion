from django.urls import path
from apps.modules.views import (
    ResumeAnalyzerView,
    LegalAnalyzerView,
    MedicalAnalyzerView,
    ResearchAssistantView,
    CodeReviewerView,
    FakeNewsDetectorView,
    QuickAgentRouterView,
)
from apps.modules.billing import StripeCheckoutView

urlpatterns = [
    path('resume-analyzer/', ResumeAnalyzerView.as_view(), name='resume_analyzer'),
    path('legal-analyzer/', LegalAnalyzerView.as_view(), name='legal_analyzer'),
    path('medical-analyzer/', MedicalAnalyzerView.as_view(), name='medical_analyzer'),
    path('research-assistant/', ResearchAssistantView.as_view(), name='research_assistant'),
    path('code-reviewer/', CodeReviewerView.as_view(), name='code_reviewer'),
    path('fake-news/', FakeNewsDetectorView.as_view(), name='fake_news'),
    path('route-query/', QuickAgentRouterView.as_view(), name='route_query'),
    path('billing/checkout/', StripeCheckoutView.as_view(), name='stripe_checkout'),
]
