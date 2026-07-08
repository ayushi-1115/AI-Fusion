from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from django.http import JsonResponse

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/auth/', include('apps.users.urls')),
    path('api/v1/documents/', include('apps.documents.urls')),
    path('api/v1/chats/', include('apps.chats.urls')),
    path('api/v1/modules/', include('apps.modules.urls')),
    path('api/v1/analytics/', include('apps.analytics.urls')),
    path('api/v1/health/', lambda request: JsonResponse({"status": "ok", "message": "API is healthy"})),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
