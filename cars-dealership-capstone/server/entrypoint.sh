#!/bin/bash
set -e

echo "=== Starting Microservices ==="
# 1. Start Database Microservice
cd /app/database && node app.js &
cd /app

# 2. Start Sentiment Analyzer Microservice
python djangoapp/microservices/app.py &

# 3. Database migrations & setup
echo "Applying database migrations..."
python manage.py makemigrations --noinput || true
python manage.py migrate --noinput

echo "Seeding initial data..."
python -c "
import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'djangoproj.settings')
django.setup()
from djangoapp.populate import initiate
from django.contrib.auth.models import User

initiate()

# Ensure superuser root exists
root_user, _ = User.objects.get_or_create(username='root', defaults={'is_superuser': True, 'is_staff': True, 'email': 'root@example.com'})
root_user.set_password('admin12345')
root_user.is_superuser = True
root_user.is_staff = True
root_user.save()

# Ensure testuser1 exists
test_user, _ = User.objects.get_or_create(username='testuser1', defaults={'first_name': 'John', 'last_name': 'Doe', 'email': 'john@example.com'})
test_user.set_password('password123')
test_user.first_name = 'John'
test_user.last_name = 'Doe'
test_user.save()
print('Initial data and users seeded successfully.')
"

# 4. Collect static files
python manage.py collectstatic --noinput || true

echo "=== Starting Django Application ==="
exec gunicorn --bind "0.0.0.0:${PORT:-8000}" --workers 3 djangoproj.wsgi
