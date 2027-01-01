"""Fixed-window rate limiting on top of Django's cache.

Correct for the single-process free tier (LocMem). When REDIS_URL is set the
same counters become shared across workers/instances. Client IP comes from
REMOTE_ADDR only; X-Forwarded-For is spoofable unless a trusted proxy strips
it, so it is deliberately not read here.
"""

import hashlib

from django.core.cache import cache


def client_ip(request) -> str:
    return request.META.get("REMOTE_ADDR", "unknown")


def is_rate_limited(scope: str, identity: str, limit_per_hour: int) -> bool:
    """Record one hit; return True when the hourly limit is exceeded."""
    if limit_per_hour <= 0:
        return False
    digest = hashlib.sha256(f"{scope}:{identity}".encode()).hexdigest()
    key = f"ratelimit:{digest}"
    try:
        count = cache.incr(key)
    except ValueError:
        # Key absent (or expired): start a fresh one-hour window.
        cache.add(key, 1, timeout=3600)
        count = 1
    return count > limit_per_hour
