# HR Buddy — AI-Powered HR Chatbot

An intelligent HR assistant chatbot that helps employees with HR policies, leave applications, and status tracking. Built with FastAPI, React, and Groq (Llama 3.3 70B).

![Python](https://img.shields.io/badge/Python-3.11+-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwindcss)
![Groq](https://img.shields.io/badge/Groq-Llama_3.3_70B-orange)

---

## Features

- **HR FAQ Chatbot** — Ask questions about leave policies, holidays, benefits, working hours, dress code, and more. Answers are grounded in a company HR knowledge base.
- **Leave Application via Chat** — Apply for leave through natural conversation. The bot extracts leave type, dates, and reason automatically.
- **Leave Status Tracking** — Check the status of your leave applications anytime.
- **Manager Dashboard** — Managers can view pending leave requests and approve/reject them with comments.
- **Conversation Context** — The bot remembers recent conversation history for natural multi-turn dialogue.
- **User Switching** — Toggle between Employee and Manager personas (demo mode, no authentication).

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Backend    | Python, FastAPI, SQLAlchemy (async) |
| Frontend   | React 18, Vite, Tailwind CSS       |
| AI/LLM     | Groq API — Llama 3.3 70B           |
| Database   | SQLite (via aiosqlite)              |

---

## Architecture

```
React Frontend (Vite + Tailwind)
    |
    | REST API
    v
FastAPI Backend
    ├── POST /api/chat          → Two-stage LLM pipeline
    ├── GET  /api/chat/history  → Message history
    ├── POST /api/leave/apply   → Submit leave application
    ├── GET  /api/leave/status  → Employee's leave list
    ├── GET  /api/manager/pending → Pending leaves for manager
    ├── PUT  /api/manager/review  → Approve/reject leave
    └── GET  /api/users           → List users
    |
    ├── Groq API → Intent classification + FAQ answering
    └── SQLite   → Users, leave requests, chat messages
```

### Two-Stage LLM Pipeline

Every chat message goes through:

1. **Intent Classification** (JSON mode, temperature 0.1) — Classifies as `faq`, `apply_leave`, `check_status`, `greeting`, or `other`. Extracts leave entities if applicable.
2. **Response Generation** (conditional) — FAQ questions get LLM-powered answers from the knowledge base. Incomplete leave requests trigger follow-up questions. Status checks query the database directly.

---

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI app, CORS, lifespan
│   │   ├── config.py               # Settings from environment
│   │   ├── database.py             # Async SQLAlchemy engine, seed data
│   │   ├── models.py               # ORM models
│   │   ├── schemas.py              # Pydantic schemas
│   │   ├── routers/
│   │   │   ├── chat.py             # Chat endpoints
│   │   │   ├── leave.py            # Leave CRUD
│   │   │   └── manager.py          # Manager dashboard endpoints
│   │   ├── services/
│   │   │   ├── llm_service.py      # Groq integration
│   │   │   ├── leave_service.py    # Leave business logic
│   │   │   └── notification_service.py
│   │   ├── knowledge/
│   │   │   └── hr_policy.py        # HR knowledge base
│   │   └── prompts/
│   │       └── system_prompts.py   # LLM prompts
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api/client.js
│   │   ├── context/UserContext.jsx
│   │   ├── hooks/useChat.js
│   │   ├── components/
│   │   │   ├── chat/               # ChatWindow, MessageBubble, ChatInput, LeaveFormCard
│   │   │   ├── manager/            # ManagerDashboard, LeaveRequestCard, ApprovalModal
│   │   │   └── layout/             # Header, Sidebar, UserSwitcher
│   │   └── pages/
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── render.yaml
```

---

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+
- A [Groq API key](https://console.groq.com) (free tier available)

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env and add your GROQ_API_KEY

# Run the server
uvicorn app.main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run the dev server
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API requests to the backend.

---

## Environment Variables

| Variable       | Description                      | Default                          |
|----------------|----------------------------------|----------------------------------|
| `GROQ_API_KEY` | Your Groq API key (required)     | —                                |
| `GROQ_MODEL`   | LLM model to use                 | `llama-3.3-70b-versatile`       |
| `DATABASE_URL`  | SQLite connection string         | `sqlite+aiosqlite:///./hr_buddy.db` |
| `CORS_ORIGINS` | Allowed CORS origins (comma-separated) | `http://localhost:5173`    |

---

## Usage

### As an Employee

- **Ask HR questions**: "What is the leave policy?", "How many holidays in 2026?", "What are the benefits?"
- **Apply for leave**: "I need sick leave from March 10 to March 12 for a doctor appointment"
- **Check leave status**: "What's the status of my leave?"

### As a Manager

- Switch to the Manager persona using the user switcher in the header
- View pending leave requests on the Manager Dashboard
- Approve or reject requests with optional comments

---

## Seeded Data

The database is seeded on startup with two users:

| Name          | Role     | Email                    |
|---------------|----------|--------------------------|
| Priya Sharma  | Employee | priya.sharma@company.com |
| Rahul Verma   | Manager  | rahul.verma@company.com  |

---

## HR Knowledge Base

The bot answers questions from a built-in knowledge base covering:

- **Leave Policy** — Casual, sick, earned, unpaid leave rules and carry-forward
- **Holiday Calendar 2026** — Full list of company holidays
- **Benefits** — Health insurance, provident fund, gratuity
- **Onboarding & Probation** — Probation period, confirmation process
- **Work From Home** — WFH policy and eligibility
- **Working Hours** — Office timings, flexible hours
- **Dress Code** — Workplace attire guidelines

---

## License

This project is for educational and demonstration purposes.
