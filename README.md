# GradedAI — AI Code Grading & Doubt Resolution Portal

An AI-assisted academic coding assessment and doubt-resolution platform where students solve programming problems in multiple languages, receive automated grading with Gemini AI qualitative feedback, and interact with teachers through a tracked doubt-resolution workflow.

---

## Overview

**GradedAI** addresses two key challenges in computer science education:
1. **Instant, Multi-Language Code Evaluation**: Automates deterministic test-case execution across **Python, Java, C++, JavaScript, and C**, paired with qualitative feedback from Gemini AI.
2. **Moderated Doubt Resolution Workflow**: Allows students to ask programming questions while ensuring all AI-generated draft answers undergo human teacher verification, state tracking, and approval before public release.

---

## Key Features

- ⚡ **Multi-Language Code Sandbox**: Solves coding problems using Python, Java, C++, JavaScript, or C with instant input/output feedback.
- 🎯 **Automated Test-Case Grading**: Evaluates student code against public sample cases and hidden edge-case test suites.
- 🤖 **Gemini-Powered AI Feedback**: Generates detailed code reviews covering strengths, areas of improvement, and time/space complexity analysis.
- 👥 **Role-Based LMS Access**: Separate, tailored user experiences for **Students** (Aarav Sharma) and **Teachers** (Dr. Priya Sharma).
- 📌 **Interactive Doubt Board**: Track doubt state progression live (`Submitted ✓` ➔ `Seen by Teacher ✓` ➔ `Under Review ✓` ➔ `Teacher Replied / Resolved ✓`).
- ✍️ **Teacher Review Workspace**: Teachers inspect, edit, approve, or reject AI-generated doubt answers prior to publication.
- 📊 **Dynamic LMS Dashboards**: Dynamic progress cards for attempted problems, grade pass rates, and active doubt status.
- 🔐 **Safe Password Recovery**: Built-in credential verification modal for academic portal login.

---

## System Architecture

```mermaid
graph TD
    User([Student / Teacher User]) <-->|HTTPS / React| FE[Next.js Frontend / Vercel]
    FE <-->|REST API + JWT Auth| BE[Express Backend / Render]
    
    subgraph Core Infrastructure Layer
        BE <-->|Prisma ORM| DB[(Supabase PostgreSQL)]
        BE <-->|Multi-Lang Execution| Sandbox[Piston Remote Sandbox / Fallback Engine]
        BE <-->|Code Review & Draft Answers| AI[Gemini AI Provider]
    end
```

---

## Academic Workflows

### 1. Student Code Grading Workflow
```
Student Selects Problem ➔ Chooses Language (Python/Java/C++/JS/C) ➔ Writes Solution
    ➔ Run Sample Tests (Public Cases)
    ➔ Submit Final Solution
    ➔ Piston / Execution Engine Runs Hidden Test Suite
    ➔ Deterministic Score Calculated (0–100%)
    ➔ Gemini AI Generates Qualitative Review
    ➔ Submission Record & AI Feedback Saved to Supabase
```

### 2. Moderated Doubt Resolution Workflow
```
Student Posts Question ➔ System Stores Doubt ('SUBMITTED') ➔ Gemini Generates AI Draft Answer ('PENDING')
    ➔ Teacher Opens Queue ➔ System Marks Doubt ('SEEN_BY_TEACHER')
    ➔ Teacher Edits Draft ➔ Status ('UNDER_REVIEW')
    ➔ Teacher Approves & Publishes ➔ Doubt Marked ('RESOLVED')
    ➔ Verified Solution Published to Student Doubt Board
```

---

## Tech Stack

| Domain | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), TypeScript, React 18, Tailwind CSS, Lucide React Icons |
| **Backend** | Node.js, Express, TypeScript, Zod, JWT, Helmet |
| **Database & ORM** | Supabase PostgreSQL, Prisma ORM |
| **Artificial Intelligence** | Google Gemini AI (`@google/generative-ai`) |
| **Code Execution** | Piston Remote Execution Engine & Native Compiler Engine |
| **Deployment** | Frontend on Vercel, Backend on Render, Database on Supabase |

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

Sync Database Schema & Seed Data:
```bash
npx prisma db push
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

## Demo Accounts

For demonstration and grading evaluation, use the following demo credentials:

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Student** | Aarav Sharma | `student@example.com` | `student123` |
| **Teacher** | Dr. Priya Sharma | `teacher@example.com` | `teacher123` |

*Or use the 1-Click Evaluation Login buttons on the login page.*

---

## API Overview

### Authentication
- `POST /api/auth/login`: Authenticates credentials & returns JWT token.
- `POST /api/auth/forgot-password`: Verifies user account and provides demo password recovery hint.
- `GET /api/auth/me`: Retrieves current authenticated user context.

### Problems & Execution
- `GET /api/problems`: Returns all 12 algorithm problems.
- `GET /api/problems/:id`: Retrieves detailed problem statement and test cases.
- `POST /api/problems/:id/run`: Executes code against public sample test cases.
- `POST /api/problems/:id/submit`: Evaluates code against hidden test cases, calculates score, and generates Gemini feedback.

### Doubt Resolution Workflow
- `POST /api/doubts`: Student posts a doubt; generates pending AI draft.
- `GET /api/doubts`: Returns public doubts with state timelines.
- `GET /api/teacher/reviews`: Teacher fetches pending review queue.
- `PATCH /api/teacher/reviews/:id/edit`: Teacher updates AI draft.
- `POST /api/teacher/reviews/:id/approve`: Teacher approves and publishes answer (`RESOLVED`).
- `POST /api/teacher/reviews/:id/reject`: Teacher rejects AI draft.

---

## Project Structure

```
ai-code-grading-portal/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema (User, Problem, Submission, Doubt, AIAnswerDraft)
│   │   └── seed.ts             # Seeds Indian demo users & 12 algorithm problems
│   ├── src/
│   │   ├── ai/                 # Gemini AI integration factory & prompts
│   │   ├── sandbox/            # Piston & local compiler execution providers
│   │   ├── routes/             # Express API routes (auth, problems, doubts, teacher)
│   │   ├── workflows/          # Doubt resolution & state transition services
│   │   └── server.ts           # Server entry point
├── frontend/
│   ├── app/
│   │   ├── login/              # Portal login & Password recovery modal
│   │   ├── dashboard/          # Student dashboard with live dynamic metrics
│   │   ├── problems/           # Problem list & multi-language coding workspace
│   │   ├── submissions/        # Submission history & Gemini code reviews
│   │   ├── doubts/             # Interactive Doubt Board & resolution timeline
│   │   └── teacher/            # Teacher moderation review workspace
│   ├── components/         # CodeEditor, OutputPanel, Navbar
│   └── utils/                  # Multi-language starter code templates
└── README.md
```

---

## Portal Interface Showcase

### 1. Portal Login & Password Recovery
*Academic portal authentication with 1-click evaluation access and password recovery dialog.*

### 2. Student Dashboard
*Dynamic performance metrics showing problems attempted, pass rates, average grade, and doubt status.*

### 3. Multi-Language Code Workspace
*Algorithm workspace with dropdown selection for Python, Java, C++, JavaScript, and C.*

### 4. Interactive Doubt Board & Timeline
*Live doubt tracking timeline (`Submitted ✓` ➔ `Seen by Teacher ✓` ➔ `Under Review ✓` ➔ `Teacher Replied / Resolved ✓`).*

### 5. Teacher Moderation Queue
*Teacher portal for editing, approving, and publishing AI-suggested responses to students.*

---

## Deployment Architecture

- **Frontend**: Deployed on **Vercel** connected to `main` branch.
- **Backend**: Deployed on **Render** (Node.js web service).
- **Database**: Hosted on **Supabase PostgreSQL** with connection pooling.

---

## Future Enhancements

- 📈 Extended analytics graph for student progress over academic terms.
- 🔔 Live WebSocket notifications for teacher responses on student doubts.
- 🛡️ Plagiarism similarity detection across student submissions.
