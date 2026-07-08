from django.urls import path
from apps.analytics.views import TelemetryAnalyticsView, ActivityLogStreamView

urlpatterns = [
    path('telemetry/', TelemetryAnalyticsView.as_view(), name='telemetry_stats'),
    path('activities/', ActivityLogStreamView.as_view(), name='activities_logs'),
]
