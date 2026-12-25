from django.shortcuts import render

# Create your views here.
from rest_framework import generics, permissions

from apps.accounts.permissions import IsAdmin

from .models import AuditLog
from .serializers import AuditLogSerializer


class AuditLogListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated, IsAdmin]
    serializer_class = AuditLogSerializer

    def get_queryset(self):
        qs = AuditLog.objects.select_related("actor").all()
        action = self.request.query_params.get("action")
        if action:
            qs = qs.filter(action=action)
        actor = self.request.query_params.get("actor")
        if actor:
            qs = qs.filter(actor__username=actor)
        return qs