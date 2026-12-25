from .models import AuditLog


def _client_ip(request):
    if request is None:
        return None
    xff = request.META.get("HTTP_X_FORWARDED_FOR")
    if xff:
        return xff.split(",")[0].strip()
    return request.META.get("REMOTE_ADDR")


def log_action(
    *,
    actor=None,
    action,
    target=None,
    target_type="",
    target_id="",
    description="",
    metadata=None,
    request=None,
):
    if target is not None and not target_id:
        target_id = str(getattr(target, "pk", ""))

    return AuditLog.objects.create(
        actor=actor if getattr(actor, "is_authenticated", False) else None,
        action=action,
        target_type=target_type or (target.__class__.__name__ if target else ""),
        target_id=str(target_id or ""),
        description=description,
        metadata=metadata or {},
        ip_address=_client_ip(request),
    )