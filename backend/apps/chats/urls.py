from django.urls import path
from apps.chats.views import ChatSessionView, ChatMessageView

urlpatterns = [
    path('', ChatSessionView.as_view(), name='chat_sessions'),
    path('<uuid:chat_id>/messages/', ChatMessageView.as_view(), name='chat_messages'),
]
