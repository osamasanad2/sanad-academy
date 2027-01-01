FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

COPY pyproject.toml manage.py ./
COPY config ./config
COPY academy ./academy
RUN pip install . \
    && DJANGO_SECRET_KEY=build-only-not-a-secret USE_SQLITE_FOR_DEV=true \
       python manage.py collectstatic --noinput \
    && useradd --create-home appuser \
    && chown -R appuser /app

USER appuser
EXPOSE 8000
# Migrations run at boot (idempotent) so any container host can start this
# image without a separate release step.
CMD ["sh", "-c", "python manage.py migrate --noinput && gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000} --workers 1 --threads 4 --timeout 120"]
