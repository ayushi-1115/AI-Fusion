from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from apps.chats.models import Chat, ChatMessage
from apps.chats.agent_router import route_user_query


class ChatSessionView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Retrieve all chat sessions for active user."""
        chats = Chat.objects.filter(user=request.user).order_by('-updated_at')
        data = [{
            "id": c.id,
            "title": c.title,
            "agent_type": c.agent_type,
            "created_at": c.created_at
        } for c in chats]
        return Response(data, status=status.HTTP_200_OK)

    def post(self, request):
        """Create new chat session."""
        title = request.data.get('title', 'New Conversation')
        agent_type = request.data.get('agent_type', 'router')
        
        chat = Chat.objects.create(
            user=request.user,
            title=title,
            agent_type=agent_type
        )
        return Response({
            "id": chat.id,
            "title": chat.title,
            "agent_type": chat.agent_type,
            "created_at": chat.created_at
        }, status=status.HTTP_201_CREATED)


class ChatMessageView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, chat_id):
        """Fetch message logs in a session."""
        try:
            chat = Chat.objects.get(id=chat_id, user=request.user)
        except Chat.DoesNotExist:
            return Response({"error": "Chat session not found"}, status=status.HTTP_404_NOT_FOUND)
            
        messages = ChatMessage.objects.filter(chat=chat).order_by('created_at')
        data = [{
            "id": m.id,
            "sender": m.sender,
            "message": m.message,
            "citations": m.citations,
            "created_at": m.created_at
        } for m in messages]
        
        return Response(data, status=status.HTTP_200_OK)

    def post(self, request, chat_id):
        """Submit prompt and dispatch coordinator response."""
        try:
            chat = Chat.objects.get(id=chat_id, user=request.user)
        except Chat.DoesNotExist:
            return Response({"error": "Chat session not found"}, status=status.HTTP_404_NOT_FOUND)
            
        prompt = request.data.get('message', '')
        if not prompt:
            return Response({"error": "message content is required"}, status=status.HTTP_400_BAD_REQUEST)

        # 1. Save user prompt
        user_msg = ChatMessage.objects.create(
            chat=chat,
            sender='user',
            message=prompt
        )

        # 2. Dispatch coordinator
        coordinator_res = route_user_query(prompt)
        routed_agent = coordinator_res["routed_agent"]
        reply = coordinator_res["response"]
        
        # Update chat agent focus type dynamically
        chat.agent_type = routed_agent
        chat.save()

        # 3. Save assistant reply
        assistant_msg = ChatMessage.objects.create(
            chat=chat,
            sender='assistant',
            message=reply,
            citations=[]
        )

        return Response({
            "user_message": {
                "id": user_msg.id,
                "sender": user_msg.sender,
                "message": user_msg.message,
                "created_at": user_msg.created_at
            },
            "assistant_message": {
                "id": assistant_msg.id,
                "sender": assistant_msg.sender,
                "message": assistant_msg.message,
                "routed_agent": routed_agent,
                "created_at": assistant_msg.created_at
            }
        }, status=status.HTTP_201_CREATED)
