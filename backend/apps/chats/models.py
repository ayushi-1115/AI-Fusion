import uuid
from django.db import models
from django.conf import settings


class Chat(models.Model):
    AGENT_TYPES = (
        ('router', 'Router Agent'),
        ('hr', 'HR Agent'),
        ('finance', 'Finance Agent'),
        ('legal', 'Legal Agent'),
        ('medical', 'Medical Agent'),
        ('research', 'Research Agent'),
        ('coding', 'Coding Agent'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='chats')
    title = models.CharField(max_length=255, default='New Conversation')
    agent_type = models.CharField(max_length=20, choices=AGENT_TYPES, default='router')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} - {self.agent_type}"


class ChatMessage(models.Model):
    SENDER_CHOICES = (
        ('user', 'User'),
        ('assistant', 'AI Assistant'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    chat = models.ForeignKey(Chat, on_delete=models.CASCADE, related_name='messages')
    sender = models.CharField(max_length=15, choices=SENDER_CHOICES)
    message = models.TextField()
    citations = models.JSONField(default=list, blank=True)  # References to documents, pages, sources
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.sender}: {self.message[:50]}..."
