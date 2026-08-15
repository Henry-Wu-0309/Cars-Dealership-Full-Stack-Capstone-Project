FROM python:3.10-slim

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    APP=/app \
    PORT=8000

# Install Node.js, npm, curl
RUN apt-get update && apt-get install -y --no-install-recommends \
    nodejs \
    npm \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR $APP

# Copy and install python dependencies
COPY cars-dealership-capstone/server/requirements.txt $APP/
RUN pip install --no-cache-dir -r requirements.txt \
    && python -c "import nltk; nltk.download('vader_lexicon', quiet=True)"

# Copy and install database dependencies
COPY cars-dealership-capstone/server/database/package*.json $APP/database/
WORKDIR $APP/database
RUN npm install

# Copy application source
WORKDIR $APP
COPY cars-dealership-capstone/server/ $APP/

# Install and build frontend
WORKDIR $APP/frontend
RUN npm install && npm run build

WORKDIR $APP

EXPOSE 8000

RUN chmod +x /app/entrypoint.sh

ENTRYPOINT ["/bin/bash", "/app/entrypoint.sh"]
