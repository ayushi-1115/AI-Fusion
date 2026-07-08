import uuid
from django.db import models
from django.conf import settings


class Document(models.Model):
    FILE_TYPES = (
        ('pdf', 'PDF Document'),
        ('docx', 'Word Document'),
        ('csv', 'CSV File'),
        ('xlsx', 'Excel Sheet'),
        ('pptx', 'PowerPoint Presentation'),
        ('image', 'Image File'),
    )

    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='documents')
    name = models.CharField(max_length=255)
    file_url = models.CharField(max_length=500)
    file_type = models.CharField(max_length=10, choices=FILE_TYPES)
    file_size = models.IntegerField()  # in bytes
    status = models.CharField(max_length=15, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.file_type})"
