from django.contrib import admin
from django.urls import path
from ninja import NinjaAPI

from academy.api import auth_router, certificates_router, exams_router, progress_router

api = NinjaAPI(
    title="Sanad Academy API",
    version="0.1.0",
    description="REST API implementing docs/api-contract/openapi.yaml",
)


@api.get("/health", tags=["Health"], operation_id="healthCheck")
def health_check(request):
    return {"status": "ok", "version": "0.1.0"}


api.add_router("/auth", auth_router)
api.add_router("/progress", progress_router)
api.add_router("/courses", exams_router)
api.add_router("/certificates", certificates_router)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", api.urls),
]
