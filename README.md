# GradedAI — AI Code Grading & Doubt Resolution Portal

An AI-assisted academic coding assessment and doubt-resolution platform where students solve programming problems in multiple languages, receive automated grading with Gemini AI qualitative feedback, and interact with teachers through a tracked doubt-resolution workflow.

---

## Overview

**GradedAI** addresses key challenges in computer science education:
1. **Instant, Multi-Language Code Evaluation**: Automates deterministic test-case execution across **JavaScript, Python 3, Java, C++, and C**, paired with qualitative feedback from Gemini AI.
2. **IDE-Style Resizable Workspace**: Provides a drag-and-resize coding environment with full-screen editor support.
3. **Moderated Doubt Resolution Workflow**: Allows students to ask programming questions while ensuring all AI-generated draft answers undergo human teacher verification, state tracking, and approval before public release.
4. **Real Backend Notifications**: Notifies students when their doubts have been resolved by teachers upon login or dashboard entry.

---

## Live Demo

- **Frontend Application**: [https://ai-code-grading-portal-frontend.vercel.app](https://ai-code-grading-portal-frontend.vercel.app)
- **Backend Service**: [https://ai-code-grading-portal-backend.onrender.com](https://ai-code-grading-portal-backend.onrender.com)
- **Backend Health Check**: [https://ai-code-grading-portal-backend.onrender.com/api/health](https://ai-code-grading-portal-backend.onrender.com/api/health)

---

## Demo / Reviewer Credentials

For evaluation and testing, click **Reviewer Access** on the login page or use the credentials below:

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Student** | **Gagandeep Singh** | `student@example.com` | `student123` |
| **Teacher** | **Dr. Priya Sharma** | `teacher@example.com` | `teacher123` |

*Note: These are demo environment evaluation credentials.*

---

## Key Features

- ⚡ **Multi-Language Execution Engine**: Execute code in **JavaScript, Python 3, Java, C++, and C** with instant input/output feedback via Piston Remote API and local fallbacks.
- 🎯 **Deterministic Test-Case Grading**: Evaluates student code against public sample cases and hidden edge-case test suites.
- 🤖 **Gemini-Powered AI Feedback**: Generates detailed code reviews covering strengths, areas of improvement, and time/space complexity analysis.
- 💻 **Resizable IDE-Style Coding Workspace**: Drag-and-drop resizable split panes between problem descriptions, Monaco editor, and output panels, plus Expand/Fullscreen mode.
- 👥 **Role-Based LMS Access**: Tailored user experiences for **Students** (Gagandeep Singh) and **Teachers** (Dr. Priya Sharma).
- 🔔 **Student Resolution Notifications**: Real backend-driven notification system informing students when doubts are resolved by teachers.
- ☀/🌙 **Light & Dark Theme Toggle**: Full theme support with user preference persistence and hydration safety.
- 📌 **Interactive Doubt Board & Timeline**: Live doubt state progression (`Submitted ✓` ➔ `Seen by Teacher ✓` ➔ `Under Review ✓` ➔ `Teacher Replied / Resolved ✓`).
- ✍️ **Teacher Review Workspace**: Teachers inspect, edit, approve, or reject AI-generated doubt answers prior to student publication.
- 🔑 **Reviewer Access Modal**: 1-click login popup and copyable credentials for evaluator access.

---

## Architecture

```mermaid
graph TD
    User([Student / Teacher User]) <-->|HTTPS / React 18| FE[Next.js 14 Frontend / Vercel]
    FE <-->|REST API + JWT Auth| BE[Express Backend / Render]
    
    subgraph Core Infrastructure Layer
        BE <-->|Prisma ORM| DB[(Supabase PostgreSQL)]
        BE <-->|Multi-Lang Execution| Sandbox[Piston Remote Sandbox / Fallback Engine]
        BE <-->|Code Review & Draft Answers| AI[Gemini AI Provider]
    end
```

---

## Student Workflow

1. **Login**: Authenticate as Gagandeep Singh (`student@example.com`).
2. **Select Problem**: Choose from 12 algorithm challenges.
3. **Write Solution**: Write code in JavaScript, Python 3, Java, C++, or C.
4. **Run Sample Tests**: Verify output against public sample cases.
5. **Submit Solution**: Evaluate against hidden test cases for final 0–100% grade score.
6. **Qualitative Review**: Inspect Gemini AI code review (strengths, improvements, time & space complexity).
7. **Ask Doubt**: Submit a programming question if stuck.
8. **Receive Notification**: Log in after teacher approval to view the notification banner, notification bell badge, and verified solution timeline.

---

## Teacher Workflow

1. **Login**: Authenticate as Dr. Priya Sharma (`teacher@example.com`).
2. **Inspect Review Queue**: View pending student doubts and AI-generated answer drafts.
3. **Review & Edit Draft**: Modify the AI draft for accuracy.
4. **Approve & Resolve**: Approve the answer, updating doubt status to `RESOLVED` and publishing it to the student board.

---

## Tech Stack

| Domain | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), TypeScript, React 18, Tailwind CSS, Lucide React Icons |
| **Backend** | Node.js, Express, TypeScript, Zod, JWT, Helmet |
| **Database & ORM** | Supabase PostgreSQL, Prisma ORM |
| **Artificial Intelligence** | Google Gemini AI (`@google/generative-ai`) |
| **Code Execution** | Remote Piston Sandbox API & Native Fallback Execution Engine |
| **Deployment** | Vercel (Frontend), Render (Backend), Supabase (Database) |

---

## Local Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm / npx
- Supabase PostgreSQL database URL

### 1. Clone Repository
```bash
git clone https://github.com/gagandeepsingh76/ai-code-grading-portal.git
cd ai-code-grading-portal
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` inside `backend/`:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=<your-supabase-database-url>
DIRECT_URL=<your-supabase-direct-url>
JWT_SECRET=<your-jwt-secret>
GEMINI_API_KEY=<your-gemini-api-key>
CODE_EXECUTION_PROVIDER=piston
SANDBOX_API_URL=https://emkc.org/api/v2/piston
```

Validate & Sync Prisma Schema:
```bash
npx prisma validate
npx prisma generate
npm run seed
```

Start Backend Server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Create `.env.local` inside `frontend/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start Frontend Dev Server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables Overview

### Backend Required Variable Names
- `NODE_ENV`
- `PORT`
- `FRONTEND_URL`
- `DATABASE_URL`
- `DIRECT_URL`
- `GEMINI_API_KEY`
- `AI_PROVIDER`
- `CODE_EXECUTION_PROVIDER`
- `SANDBOX_API_URL`
- `SANDBOX_API_KEY` *(optional)*
- `JWT_SECRET`

### Frontend Required Variable Names
- `NEXT_PUBLIC_API_URL`

---

## Screenshots Gallery

Screenshots are organized under [`docs/screenshots/`](file:///c:/Users/HP/OneDrive/Documents/Desktop/New%20folder/docs/screenshots/):

- `login.png` — Login page & Reviewer Access modal
- `student-dashboard.png` — Student dashboard & metrics
- `problem-workspace.png` — Resizable multi-language IDE workspace
- `grading-result.png` — Deterministic test grading & Gemini AI code review
- `doubt-board.png` — Student doubt board & resolution activity timeline
- `teacher-review.png` — Teacher moderation workspace & AI draft editor
- `light-theme.png` — Light mode UI overview

---

## Deployment Architecture

- **Frontend**: Deployed on **Vercel** connected to `main` branch.
- **Backend**: Deployed on **Render** (Node.js web service).
- **Database**: Hosted on **Supabase PostgreSQL** with connection pooling.
