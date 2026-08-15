# Best Cars Dealership - Full-Stack Capstone Project

An enterprise-grade, multi-tier car dealership web application built as part of the **IBM Full Stack Software Developer Professional Certificate**.

![Dealerships Banner](server/frontend/static/car_dealership.jpg)

---

## 🏗️ Architecture & Tech Stack

The application is architected into loosely-coupled, containerized microservices:

1. **Frontend Client (`server/frontend/`)**:
   - Built with **React 18** and **Bootstrap 5**.
   - Features dynamic views for Dealerships directory with state filtering, detailed dealer profiles, customer review sentiment badges, and review submission forms with interactive car make/model selection.
   - Client-side authentication handling with session persistence.

2. **Core Backend & User Management (`server/djangoapp/`)**:
   - Powered by **Django 3.2+ / Python 3.10+**.
   - Manages user authentication (Sign Up, Sign In, Sign Out, Session state).
   - Relational database (**SQLite / PostgreSQL**) storing `CarMake` and `CarModel` entities.
   - Acts as an API gateway and reverse proxy connecting the frontend to microservices.

3. **Dealerships & Reviews Database Microservice (`server/database/`)**:
   - Built with **Node.js, Express, and MongoDB (Mongoose)**.
   - Exposes RESTful APIs (`/fetchDealers`, `/fetchDealers/:state`, `/fetchDealer/:id`, `/fetchReviews`, `/fetchReviews/dealer/:id`, `/insert_review`).

4. **Sentiment Analyzer Microservice (`server/djangoapp/microservices/`)**:
   - Built with **Python Flask** and **NLTK (VADER Sentiment Intensity Analyzer)**.
   - Evaluates customer review text to classify polarity (`positive`, `neutral`, `negative`).

5. **DevOps & Containerization**:
   - **Docker & Docker Compose** for multi-container local orchestration.
   - **GitHub Actions** CI workflow for continuous code quality and automated testing.

---

## 📂 Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml                 # CI/CD Workflow
├── docker-compose.yml             # Multi-container orchestration
├── paradise-nursery-shopping-cart/ # Archived Front-End lab
└── server/
    ├── Dockerfile                 # Django Backend Dockerfile
    ├── entrypoint.sh              # Container startup script
    ├── manage.py                  # Django CLI
    ├── requirements.txt           # Python dependencies
    ├── database/                  # Express + MongoDB microservice
    │   ├── app.js
    │   ├── dealership.js
    │   ├── review.js
    │   ├── Dockerfile
    │   └── data/                  # Seed datasets (dealerships, reviews)
    ├── djangoapp/                 # Django application
    │   ├── models.py              # CarMake & CarModel schemas
    │   ├── admin.py               # Django Admin configuration
    │   ├── views.py               # Authentication & proxy views
    │   ├── urls.py                # Django app routing
    │   ├── restapis.py            # Microservice client helpers
    │   ├── populate.py            # Initial car data seeding
    │   └── microservices/         # Flask Sentiment Analyzer microservice
    ├── djangoproj/                # Django project settings & main routing
    └── frontend/                  # React Single Page Application (SPA)
        ├── src/
        │   ├── components/        # React components (Dealers, Dealer, Header, Login, Register, PostReview)
        │   └── App.js
        └── static/                # Static HTML pages (Home, About, Contact)
```

---

## 🚀 Getting Started

### Method 1: Using Docker Compose (Recommended)

1. Clone your repository:
   ```bash
   git clone https://github.com/Henry-Wu-0309/Cars-Dealership-Full-Stack-Capstone-Project.git
   cd Cars-Dealership-Full-Stack-Capstone-Project
   ```

2. Build and start all services:
   ```bash
   docker-compose up --build
   ```

3. Access the services:
   - **Web Application**: `http://localhost:8000/`
   - **Express Mongo API**: `http://localhost:3030/`
   - **Sentiment Analyzer**: `http://localhost:5050/`

---

### Method 2: Local Development Setup

#### 1. Setup Django Backend
```bash
cd server
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

#### 2. Setup Node.js / MongoDB Microservice
```bash
cd server/database
npm install
node app.js
```

#### 3. Setup React Frontend
```bash
cd server/frontend
npm install
npm run build # Or npm start for React dev server
```

---

## 🧪 Key Features Demonstrated

- ✅ **Authentication**: User registration, login, logout with session management.
- ✅ **Relational Data Modeling**: Car Makes with nested Car Models in Django Admin.
- ✅ **NoSQL Data Modeling**: Dealerships and customer reviews stored in MongoDB.
- ✅ **Microservice Integration**: Django backend proxies requests to Express and Flask services.
- ✅ **AI Sentiment Analysis**: Automatic sentiment scoring of customer reviews.
- ✅ **Interactive UI**: Responsive navbar, filterable dealer catalog, detail pages, and review forms.

---

## 📝 License
This project is licensed under the Apache License 2.0.