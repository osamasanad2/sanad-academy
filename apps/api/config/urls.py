from django.conf import settings
from django.contrib import admin
from django.urls import path
from ninja import NinjaAPI

from academy.api import auth_router, certificates_router, exams_router, progress_router

api = NinjaAPI(
    title="Sanad Academy API",
    version="0.1.0",
    description="REST API implementing docs/api-contract/openapi.yaml",
    # Interactive docs and the raw schema are a development aid only; never
    # publish the API map from a production deployment.
    docs_url="/docs" if settings.DEBUG else None,
    openapi_url="/openapi.json" if settings.DEBUG else None,
)


@api.get("/health", tags=["Health"], operation_id="healthCheck")
def health_check(request):
    """Liveness only: never touches the database, safe for platform probes."""
    return {"status": "ok", "version": "0.1.0"}


@api.get(
    "/health/ready",
    tags=["Health"],
    operation_id="readinessCheck",
    response={200: dict, 503: dict},
)
def readiness_check(request):
    """Readiness: verifies the database answers, leaks no internals."""
    from django.db import connection

    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()
    except Exception:  # noqa: BLE001 - report state, never the error detail
        return 503, {"status": "unavailable"}
    return 200, {"status": "ready"}


api.add_router("/auth", auth_router)
api.add_router("/progress", progress_router)
api.add_router("/courses", exams_router)
api.add_router("/certificates", certificates_router)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", api.urls),
]
