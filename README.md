# AI Fusion - Multi-Agent AI SaaS Platform

AI Fusion is a production-ready, enterprise-grade AI SaaS monorepo integrating a multi-agent routing coordinator with 10 intelligent domain analyzer modules. The platform features user credentials handling, automated document RAG vectors indexing, analytical charts, rate limiting controls, and telemetry log dashboards.

---

## 🛠 Tech Stack

* **Frontend**: React.js, Vite, TypeScript, Tailwind CSS v4, Chart.js, Lucide-React, Axios.
* **Backend**: Python 3.11, Django, Django REST Framework, SimpleJWT (JSON Web Tokens).
* **Database**: PostgreSQL (Production) / SQLite (Local testing fallback).
* **Orchestration & Background Tasks**: Celery, Redis.
* **AI & NLP**: Google Gemini API, LangChain intent routing.
* **Extraction & RAG**: PyMuPDF, docx2txt, custom keyword-distance search indices.
* **DevOps**: Docker, Docker Compose, Nginx.

---

## 📂 Folder Structure

```text
ai-fusion/
├── docker-compose.yml        # Multi-container orchestrator configuration
├── docker/                   # Docker deployment configurations
│   ├── backend.Dockerfile
│   ├── frontend.Dockerfile
│   └── nginx.conf            # Nginx proxy mapping APIs and serving UI
├── frontend/                 # Vite + React + TS dashboard workspace
│   ├── dist/                 # Compiled distribution assets
│   ├── src/
│   │   ├── components/       # UI module panels (Dashboard, Resume, Legal...)
│   │   ├── index.css         # Styling, glassmorphic variables, Outfit fonts
│   │   └── App.tsx           # Collapsible workspace layout
│   └── tsconfig.json
└── backend/                  # Django backend workspace
    ├── manage.py
    ├── core/                 # Global routing and Celery instances
    └── apps/                 # Decoupled Django applications
        ├── users/            # UUID User and Role models
        ├── documents/        # PDF validations, storage, and RAG parsers
        ├── chats/            # Intent router nodes and conversation logs
        ├── modules/          # Gemini API wrapper prompts and view controllers
        └── analytics/        # Token usage audit logs and telemetry metrics
```

---

## 🚀 Getting Started

### 1. Prerequisite Environment Check
Ensure Node.js (v22+), NPM (v10+), and Python (v3.11+) are installed on your machine.

### 2. Run Locally (Traditional Setup)

#### Step A: Backend Configuration
```bash
# Navigate to backend and create virtual environment
cd backend
python -m venv venv
.\venv\Scripts\activate

# Install requirements
pip install -r requirements.txt

# Create migrations and execute setup
python manage.py makemigrations users documents chats modules analytics
python manage.py migrate

# Set environment keys (optional, will fallback to mocks if missing)
$env:GEMINI_API_KEY="your-api-key-here"

# Start the web gateway
python manage.py runserver
```

#### Step B: Frontend Configuration
In another terminal:
```bash
cd frontend
npm install
npm run dev
```

---

## 🐳 Docker Deployment (Production Ready)

To compose all networks (Postgres, Redis broker, Celery worker, Nginx host, backend, and React build stage) in one click:
```bash
docker-compose up --build
```
* **Frontend Site**: Accessible at `http://localhost/`
* **Backend API Gateway**: Accessible at `http://localhost/api/v1/`
* **Django Admin Site**: Accessible at `http://localhost/admin/`

---

## 📡 API Endpoint Index

### 1. Authentication
* `POST /api/v1/auth/register/` - Create a new user profile.
* `POST /api/v1/auth/login/` - Authenticate with email/password to retrieve JWT access + refresh tokens.
* `POST /api/v1/auth/login/refresh/` - Refresh expired access tokens.
* `GET /api/v1/auth/profile/` - Fetch profile metadata for the authenticated user.

### 2. Document RAG Ingestion
* `POST /api/v1/documents/` - Upload a document (PDF, DOCX, CSV, Image). Performs mime/size verification, saves models, and indexes text coordinates.
* `GET /api/v1/documents/` - Lists metadata of all uploaded documents for the active user.

### 3. Multi-Agent Coordinator
* `POST /api/v1/chats/` - Establish a new chat conversation room.
* `POST /api/v1/chats/<uuid:chat_id>/messages/` - Submit prompt questions. The system evaluates intent and routes the query to the designated specialist agent node (HR, Finance, Legal, Medical, Research, Coding).
* `GET /api/v1/chats/<uuid:chat_id>/messages/` - Retrieve conversation logs for a chat room.

### 4. Telemetry Telemetry
* `GET /api/v1/analytics/telemetry/` - Aggregate request counts, token usage statistics, and latency metrics.
* `GET /api/v1/analytics/activities/` - Stream user action audit trails.

---

## 🧪 Verification & Tests
To execute backend verification models and check view namespaces:
```bash
cd backend
.\venv\Scripts\python.exe manage.py test
```
