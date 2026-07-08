import uuid
from django.db import models
from apps.documents.models import Document


class ResumeReport(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    document = models.OneToOneField(Document, on_delete=models.CASCADE, related_name='resume_report')
    ats_score = models.IntegerField(default=0)
    parsed_skills = models.JSONField(default=list, blank=True)
    improvements = models.JSONField(default=list, blank=True)
    job_matching_percentage = models.IntegerField(default=0)
    skill_gap = models.JSONField(default=list, blank=True)
    interview_questions = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Resume Report for {self.document.name} (ATS: {self.ats_score})"


class LegalReport(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    document = models.OneToOneField(Document, on_delete=models.CASCADE, related_name='legal_report')
    contract_summary = models.TextField()
    clauses_detected = models.JSONField(default=list, blank=True)
    risks_detected = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Legal Report for {self.document.name}"


class MedicalReport(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    document = models.OneToOneField(Document, on_delete=models.CASCADE, related_name='medical_report')
    blood_parameters = models.JSONField(default=dict, blank=True)
    medical_summary = models.TextField()
    prescription_explanation = models.TextField(blank=True, null=True)
    health_insights = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Medical Report for {self.document.name}"


class ResearchPaperReport(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    document = models.OneToOneField(Document, on_delete=models.CASCADE, related_name='research_report')
    summary = models.TextField()
    extracted_keywords = models.JSONField(default=list, blank=True)
    flashcards = models.JSONField(default=list, blank=True)
    citations = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Research Report for {self.document.name}"
