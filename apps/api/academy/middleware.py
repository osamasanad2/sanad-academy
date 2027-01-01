"""Rate limiting for the Django admin login page.

The API auth endpoints already use academy.ratelimit; the admin login is a
plain Django view, so it gets the same fixed-window counters via middleware.
Only POST attempts count, per client IP and per submitted username.
"""

from django.conf import settings
from django.http import HttpResponse

from academy.ratelimit import client_ip, is_rate_limited


class AdminLoginRateLimitMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.method == "POST" and request.path.rstrip("/") == "/admin/login":
            limit = settings.RATE_LIMIT_ADMIN_PER_HOUR
            username = request.POST.get("username", "").strip().lower()
            if is_rate_limited("admin-login-ip", client_ip(request), limit) or (
                username
                and is_rate_limited("admin-login-user", username, limit)
            ):
                return HttpResponse(
                    "Too many login attempts. Please try again later.",
                    status=429,
                    content_type="text/plain",
                )
        return self.get_response(request)
