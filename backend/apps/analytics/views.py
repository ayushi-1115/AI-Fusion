from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from django.db.models import Sum, Count

from apps.analytics.models import AiLog, ActivityLog


class TelemetryAnalyticsView(APIView):
    permission_classes = [IsAuthenticated]  # Admins see global, users see personal in dashboard

    def get(self, request):
        """Retrieve aggregated token consumption metrics."""
        logs = AiLog.objects.all() if request.user.is_staff else AiLog.objects.filter(user=request.user)
        
        aggregates = logs.aggregate(
            total_requests=Count('id'),
            total_prompt_tokens=Sum('prompt_tokens'),
            total_completion_tokens=Sum('completion_tokens'),
            total_cost=Sum('cost')
        )
        
        # Default fallbacks if no logs exist
        return Response({
            "total_requests": aggregates.get('total_requests') or 0,
            "total_prompt_tokens": aggregates.get('total_prompt_tokens') or 0,
            "total_completion_tokens": aggregates.get('total_completion_tokens') or 0,
            "total_cost": float(aggregates.get('total_cost') or 0.0),
            "latency_avg_ms": 1250  # Average latency simulation
        }, status=status.HTTP_200_OK)


class ActivityLogStreamView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Retrieve recent user/system audit activity logs."""
        logs = ActivityLog.objects.all().order_by('-created_at')[:30] if request.user.is_staff else ActivityLog.objects.filter(user=request.user).order_by('-created_at')[:10]
        
        data = [{
            "id": l.id,
            "user_email": l.user.email if l.user else "Anonymous",
            "action": l.action,
            "ip_address": l.ip_address,
            "created_at": l.created_at
        } for l in logs]
        
        return Response(data, status=status.HTTP_200_OK)
