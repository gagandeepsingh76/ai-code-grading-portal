<div align="center">

# GradedAI

### *AI-Powered Code Grading & Teacher-Moderated Doubt Resolution Portal*

An open-source, production-grade Learning Management System (LMS) platform empowering students with instant multi-language code execution, deterministic test-case evaluation, and qualitative Gemini AI feedback, while providing educators with a human-in-the-loop workflow for reviewing and approving AI-drafted doubt answers.

<p align="center">
  <a href="https://github.com/gagandeepsingh76/ai-code-grading-portal">
    <img src="https://readme-typing-svg.demolab.com/?font=Fira+Code&size=22&pause=1000&color=38BDF8&center=true&vcenter=true&width=700&lines=AI-Powered+Coding+Assessment+Platform;Multi-Language+Code+Execution+Engine+(JS%2C+Python%2C+Java%2C+C%2B%2B%2C+C);Human-in-the-Loop+Teacher+Moderation+Workspace;Built+with+Next.js+14%2C+Express%2C+Supabase+%26+Gemini+AI" alt="GradedAI Typing Banner" />
  </a>
</p>

[![Next.js 14](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js 20](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express 4](https://img.shields.io/badge/Express-4.19-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma 5](https://img.shields.io/badge/Prisma-5.10-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-Google-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![Render](https://img.shields.io/badge/Render-Deployed-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://render.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![GitHub Last Commit](https://img.shields.io/github/last-commit/gagandeepsingh76/ai-code-grading-portal?style=for-the-badge&color=brightgreen)](https://github.com/gagandeepsingh76/ai-code-grading-portal/commits/main)
[![GitHub Repo Size](https://img.shields.io/github/repo-size/gagandeepsingh76/ai-code-grading-portal?style=for-the-badge&color=orange)](https://github.com/gagandeepsingh76/ai-code-grading-portal)
[![GitHub Stars](https://img.shields.io/github/stars/gagandeepsingh76/ai-code-grading-portal?style=for-the-badge&color=yellow)](https://github.com/gagandeepsingh76/ai-code-grading-portal/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/gagandeepsingh76/ai-code-grading-portal?style=for-the-badge&color=purple)](https://github.com/gagandeepsingh76/ai-code-grading-portal/network/members)

</div>

---

## 🌐 Live Demo

Access the deployed application and production services:

| Service | Endpoint URL | Status |
| :--- | :--- | :--- |
| **🚀 Live Frontend** | https://ai-code-grading-portal.vercel.app | ![Vercel](https://img.shields.io/badge/Vercel-Deployed-success?style=flat-square&logo=vercel) |
| **⚙️ Backend Service** | https://ai-code-grading-portal.onrender.com | ![Render](https://img.shields.io/badge/Render-Deployed-success?style=flat-square&logo=render) |
| **🏥 Backend Health Check** | https://ai-code-grading-portal.onrender.com/api/health | ![API Health](https://img.shields.io/badge/API-Health-brightgreen?style=flat-square) |
| **📂 GitHub Repository** | https://github.com/gagandeepsingh76/ai-code-grading-portal | ![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?style=flat-square&logo=github) |

> **Note:** The Render backend may take a few seconds to wake up after inactivity because it uses a free-tier deployment.

> [!NOTE]
> *Cold-Start Notice*: The backend service is hosted on Render's free tier. If inactive, initial startup may take ~30 seconds. A built-in banner on the frontend automatically manages cold-start wait times.

---

## 📑 Table of Contents

- [1. Hero Section](#gradedai)
- [2. Live Demo](#-live-demo)
- [3. Table of Contents](#-table-of-contents)
- [4. About Project](#-about-project)
  - [Problem Statement](#problem-statement)
  - [Solution](#solution)
  - [Why GradedAI](#why-gradedai)
  - [Core Objectives](#core-objectives)
- [5. Features & Highlights](#-features--highlights)
- [6. System Architecture](#-system-architecture)
- [7. Database Schema](#-database-schema)
- [8. End-to-End Workflow](#-end-to-end-workflow)
- [9. Tech Stack](#-tech-stack)
- [10. Multi-Language Execution](#-multi-language-execution)
- [11. AI Workflow & Moderation](#-ai-workflow--moderation)
- [12. Project Structure](#-project-structure)
- [13. Demo Credentials](#-demo-credentials)
- [14. Installation & Setup](#-installation--setup)
  - [Environment Variables](#environment-variables-overview)
- [15. Deployment Architecture](#-deployment-architecture)
- [16. Future Roadmap](#-future-roadmap)
- [17. Author](#-author)
- [18. Footer](#-footer)

---

## 💡 About Project

### Problem Statement
In computer science education, academic evaluators face two persistent challenges:
1. **Grading Bottlenecks**: Manually running student submissions against test cases and diagnosing logic flaws takes days, leaving students without rapid feedback.
2. **Unmoderated AI Hallucinations**: While LLMs can generate coding assistance instantly, unmoderated AI output often contains incorrect syntax or anti-patterns, confusing students without teacher verification.

### Solution
**GradedAI** provides a unified academic assessment environment:
- **Instant Execution + AI Code Review**: Code is evaluated in real time against public and hidden test cases, accompanied by qualitative Google Gemini AI analysis (strengths, improvement areas, time/space complexity).
- **Human-in-the-Loop Moderation**: When a student asks a programming question, Gemini AI generates a candidate answer draft. Teachers review, refine, and approve the draft before publication, ensuring 100% pedagogical accuracy.

### Why GradedAI
- ⚡ **Zero Feedback Latency**: Instant grade results and execution diagnostics.
- 🛡️ **Pedagogical Safety**: Guaranteed teacher verification on all AI doubt responses.
- 💻 **Resizable IDE Experience**: Monaco Editor integration with draggable split panes and full-screen views.
- 🔔 **Real-Time Notification Core**: Database-driven unread badges and resolution notifications upon user login.

### Core Objectives
- Deliver a robust multi-language runner powered by Piston Sandbox API with native local fallbacks.
- Enforce strict Role-Based Access Control (`STUDENT` vs `TEACHER`) with distinct operational dashboards.
- Maintain transactional consistency using Prisma ORM connected to Supabase PostgreSQL.

---

## ⭐ Features & Highlights

<table width="100%">
  <tr>
    <td width="50%">
      <h3>🤖 Qualitative AI Grading</h3>
      <p>Instant Gemini AI code evaluation detailing strengths, areas of improvement, and Big-O time & space complexity analysis.</p>
    </td>
    <td width="50%">
      <h3>⚡ Multi-Language Execution</h3>
      <p>Isolated code execution across <b>JavaScript, Python 3, Java, C++, and C</b> via Piston Sandbox with native local fallbacks.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>👨‍🏫 Teacher Moderation Workspace</h3>
      <p>Dedicated review queue where educators inspect, edit, and approve AI-generated draft answers before student publication.</p>
    </td>
    <td width="50%">
      <h3>💻 Resizable Split-Pane IDE</h3>
      <p>Modern coding environment built with Monaco Editor, drag-and-resize panels, and full-screen code editing support.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🔔 Student Resolution Notifications</h3>
      <p>Real-time backend notification system informing students when pending doubt tickets are resolved by teachers.</p>
    </td>
    <td width="50%">
      <h3>🌗 Light & Dark Theme</h3>
      <p>Hydration-safe theme switcher with <code>localStorage</code> persistence and system theme auto-detection.</p>
    </td>
  </tr>
</table>

### Detailed Features Matrix

| Category | Feature | Description |
| :--- | :--- | :--- |
| **Authentication** | **Role-Based Auth** | JWT-based auth with specialized dashboards for `STUDENT` and `TEACHER` roles. |
| | **1-Click Reviewer Access** | Pre-populated modal on login page allowing evaluators to log in instantly. |
| **Workspace** | **Resizable Split-Pane IDE** | Draggable pane divider separating problem description, editor, and console output. |
| | **Monaco Code Editor** | Syntax highlighting, auto-indentation, and full-screen editor view. |
| **Execution** | **Multi-Language Runner** | Isolated execution across JavaScript, Python 3, Java, C++, and C via Piston API. |
| | **Test-Case Evaluation** | Automated validation against public sample inputs and hidden edge-case suites. |
| **AI Assessment** | **Gemini AI Code Review** | Qualitative code review generating strengths, improvements, and Big-O complexity. |
| | **Draft Generation** | Automated candidate answer generation when students raise programming doubts. |
| **Moderation** | **Teacher Review Suite** | Moderation queue for teachers to inspect student code, edit AI drafts, and publish answers. |
| | **Status Tracking** | Live doubt state progression (`SUBMITTED` ➔ `SEEN` ➔ `UNDER_REVIEW` ➔ `RESOLVED`). |
| **User Experience** | **Live Notifications** | Header badge and banner alerts informing students when doubts are resolved. |
| | **Light & Dark Theme** | Hydration-safe theme engine with `localStorage` persistence and system auto-detection. |

---

## 🏗️ System Architecture

GradedAI uses a decoupled full-stack architecture built for high performance, type safety, and reliability:

```mermaid
flowchart TD
    subgraph Client ["Frontend Layer (Next.js 14 App Router / Vercel)"]
        UI["React 18 UI / Tailwind CSS"]
        Monaco["Monaco Editor Engine"]
        AuthCtx["JWT Auth Context"]
        ThemeEngine["Hydration-Safe Theme Switcher"]
    end

    subgraph Gateway ["Backend REST Gateway (Express / Node.js 20 / Render)"]
        Routes["API Controllers (/api)"]
        Guard["JWT Auth Guard & Zod Validation"]
        RateLimit["Helmet Security & Rate Limiter"]
    end

    subgraph Storage ["Persistence Layer (Supabase PostgreSQL)"]
        Prisma["Prisma ORM Client"]
        DB[("PostgreSQL Database")]
    end

    subgraph Integrations ["External Service Integrations"]
        Piston["Piston Sandbox Execution API"]
        LocalExec["Native Subprocess Local Fallback"]
        GeminiAI["Google Gemini AI (@google/generative-ai)"]
    end

    UI --> AuthCtx
    Monaco --> Routes
    Routes --> Guard
    Guard --> RateLimit
    RateLimit --> Prisma
    Prisma <--> DB

    Routes <--> Piston
    Piston -. Fallback .-> LocalExec
    Routes <--> GeminiAI
```

---

## 🗄️ Database Schema

The relational database schema is defined in Prisma ORM and hosted on **Supabase PostgreSQL**:

```mermaid
erDiagram
    User ||--o{ Submission : "submits"
    User ||--o{ Doubt : "asks"
    User ||--o{ AIAnswerDraft : "reviews"
    Problem ||--o{ TestCase : "defines"
    Problem ||--o{ Submission : "evaluates"
    Problem ||--o{ Doubt : "concerns"
    Submission ||--o{ SubmissionTestResult : "produces"
    Submission ||--o| AIFeedback : "generates"
    Doubt ||--o| AIAnswerDraft : "creates"

    User {
        string id PK
        string email UK
        string name
        string passwordHash
        UserRole role
        datetime createdAt
    }

    Problem {
        string id PK
        string title
        string slug UK
        string description
        ProblemDifficulty difficulty
        string starterCode
        string language
    }

    TestCase {
        string id PK
        string problemId FK
        string input
        string expectedOutput
        boolean isHidden
    }

    Submission {
        string id PK
        string userId FK
        string problemId FK
        string code
        string language
        SubmissionStatus status
        float score
        int passedTests
        int totalTests
    }

    AIFeedback {
        string id PK
        string submissionId FK
        string summary
        json strengths
        json improvements
        string timeComplexity
        string spaceComplexity
    }

    Doubt {
        string id PK
        string studentId FK
        string problemId FK
        string title
        string content
        DoubtStatus status
        datetime seenAt
    }

    AIAnswerDraft {
        string id PK
        string doubtId FK
        string generatedContent
        string editedContent
        ReviewStatus status
        string reviewedById FK
    }
```

---

## 🔄 End-to-End Workflow

The sequence diagram below traces the complete lifecycle from student login and code execution to teacher doubt moderation and resolution notification:

```mermaid
sequenceDiagram
    autonumber
    actor Student as 🎓 Student
    participant IDE as 💻 Next.js Frontend
    participant API as ⚙️ Express REST API
    participant Runner as ⚡ Piston Sandbox Engine
    participant Gemini as 🤖 Google Gemini AI
    actor Teacher as 👨‍🏫 Teacher
    participant DB as 🗄️ Supabase PostgreSQL

    Student->>IDE: Authenticate & Select Problem
    IDE->>API: POST /api/submissions (Code + Language)
    API->>Runner: Execute Code against Public & Hidden Test Cases
    Runner-->>API: Test Results & Execution Time
    API->>Gemini: Request Code Analysis (Strengths, Improvements, Big-O)
    Gemini-->>API: Qualitative Feedback Object
    API->>DB: Save Submission, Test Results & AI Feedback
    API-->>IDE: Return Score (0-100%) + AI Code Review

    opt Student Submits a Doubt Ticket
        Student->>IDE: Write Doubt Question
        IDE->>API: POST /api/doubts
        API->>Gemini: Generate Candidate Answer Draft
        Gemini-->>API: AI Answer Draft Content
        API->>DB: Save Doubt (SUBMITTED) & Draft (PENDING)

        Teacher->>API: GET /api/teacher/doubts (Review Queue)
        API-->>Teacher: List Pending Doubts & AI Draft Answers
        Teacher->>API: PUT /api/teacher/doubts/:id (Edit & Approve)
        API->>DB: Update Doubt Status (RESOLVED) & Publish Answer

        Student->>IDE: Login / Dashboard Entry
        IDE->>API: GET /api/doubts/notifications
        API-->>Student: Deliver Unread Notification Badge & Resolution Timeline
    end
```

---

## 🛠️ Tech Stack

| Domain | Technology | Version | Description |
| :--- | :--- | :--- | :--- |
| **Frontend** | Next.js (App Router) | `14.1.0` | React framework for server-side rendering and routing |
| | React | `18.2.0` | Component framework for dynamic interactive UI |
| | TypeScript | `5.3.3` | Type safety across client state and API contracts |
| | Tailwind CSS | `3.4.1` | Utility-first responsive styling and dark mode |
| | Lucide React | `0.344.0` | Clean SVG UI icons |
| **Backend** | Node.js | `20.x` | Asynchronous JavaScript runtime |
| | Express.js | `4.19.2` | RESTful API server framework |
| | Zod | `3.22.4` | Schema validation for HTTP payloads |
| | JsonWebToken | `9.0.2` | Secure JWT authentication token signing |
| **Database & ORM** | Supabase PostgreSQL | `15.x` | Managed cloud relational database with pooling |
| | Prisma ORM | `5.10.2` | Type-safe database queries and migrations |
| **AI & Execution** | Google Gemini AI | `0.17.1` | Generative AI code assessment (`@google/generative-ai`) |
| | Piston Sandbox API | `v2` | Multi-language code execution sandbox |
| **Deployment** | Vercel & Render | Cloud | Automated CI/CD hosting for Frontend and Backend |

---

## 💻 Multi-Language Execution

GradedAI supports real-time execution across 5 major programming languages:

```
+-----------------------------------------------------------------------+
|                      Piston Remote Execution API                      |
+---------------+-------------------+-----------------------------------+
| Language      | Version / Specs   | Input / Output Mechanism          |
+---------------+-------------------+-----------------------------------+
| JavaScript    | Node.js 18.15.0   | Standard fs read via process.stdin|
| Python 3      | CPython 3.10.0    | sys.stdin line parsing            |
| Java          | OpenJDK 15.0.2    | Scanner(System.in) IO wrapper     |
| C++           | GCC 10.2.0        | std::cin / std::cout streams      |
| C             | GCC 10.2.0        | scanf / printf standard IO        |
+---------------+-------------------+-----------------------------------+
```

### Sandbox Execution Safeguards
1. **Process Isolation**: All code is executed in ephemeral container sandboxes managed by Piston API.
2. **Timeout Enforcement**: Hard limits (5000ms max execution time) prevent infinite loops.
3. **Subprocess Fallback**: If the remote Piston API is unavailable, the backend automatically fails over to native local subprocess execution (`child_process.execFile`).

---

## 🤖 AI Workflow & Moderation

```
[Student Code Submission] ──► [Gemini 1.5 Analysis] ──► [JSON Evaluation]
                                                              │
                                                              ▼
                                                   [Strengths + Improvements]
                                                   [Time & Space Complexity ]

[Student Doubt Question]  ──► [Gemini Draft Gen]   ──► [AI Answer Draft]
                                                              │
                                                              ▼
                                                   [Teacher Review Queue]
                                                              │
                                                   (Inspect, Edit & Approve)
                                                              │
                                                              ▼
                                                   [Published to Student]
```

### Key Pedagogical Safeguards
- **Zero Unvetted AI Responses**: AI-generated answer drafts remain in `PENDING` state and are strictly hidden from students until verified.
- **Teacher Editing**: Teachers can refine code snippets, fix edge-case explanations, and click **Approve & Resolve**, publishing the answer to the student board.

---

## 📁 Project Structure

```
GradedAI/
├── backend/                        # Node.js + Express REST API Gateway
│   ├── prisma/
│   │   ├── schema.prisma           # Prisma Data Models & Enums
│   │   └── seed.ts                 # Database Seeder (12 Problems + Demo Users)
│   ├── src/
│   │   ├── config/                 # Environment Variables & App Config
│   │   ├── controllers/            # API Route Controllers (Auth, Problems, Submissions, Doubts)
│   │   ├── middleware/             # JWT Verification, Role Guards & Error Handlers
│   │   ├── routes/                 # Express API Routes
│   │   ├── services/               # Piston Code Execution & Gemini AI Services
│   │   ├── utils/                  # Zod Input Schemas & Helpers
│   │   ├── app.ts                  # Express Application Instance
│   │   └── server.ts               # HTTP Server Listener
│   ├── package.json
│   └── tsconfig.json
├── frontend/                       # Next.js 14 App Router Application
│   ├── app/
│   │   ├── dashboard/              # Student Metric Dashboard & Recent Activity
│   │   ├── doubts/                 # Student Doubt Board & Notification Center
│   │   ├── login/                  # Authentication & Reviewer Access Modal
│   │   ├── problems/               # Problem Catalog & Multi-Language IDE
│   │   ├── teacher/                # Teacher Review Queue & Moderation Suite
│   │   ├── globals.css             # Tailwind CSS Base & Custom Utilities
│   │   ├── layout.tsx              # Root Layout, Theme Script & Cold-Start Banner
│   │   └── page.tsx                # Platform Landing Page
│   ├── components/                 # Reusable UI Components (Navbar, MonacoEditor, SplitPane)
│   ├── lib/                        # API Client, Types & Theme Persistence Helpers
│   ├── package.json
│   └── tailwind.config.js
├── docs/
│   └── screenshots/                # Visual documentation asset index
├── docker-compose.yml              # Local PostgreSQL Container Config
└── README.md                       # Complete Project Documentation
```

---

## 🔑 Demo Credentials

For quick evaluation, click **Reviewer Access** on the login page or use the credentials below:

| Role | User Name | Email Address | Password | Permissions |
| :--- | :--- | :--- | :--- | :--- |
| **🎓 Student** | Gagandeep Singh | `student@example.com` | `student123` | Solve problems, execute multi-lang code, receive AI reviews, raise doubts, view notifications. |
| **👨‍🏫 Teacher** | Dr. Priya Sharma | `teacher@example.com` | `teacher123` | Access moderation queue, inspect student code, edit AI answer drafts, approve & resolve doubts. |

> [!IMPORTANT]
> *Security Notice*: Demo environment evaluation credentials only. No production keys or secrets are exposed.

---

## ⚡ Installation & Setup

### Prerequisites
- Node.js `v18.x` or `v20.x`
- npm `v9.x` or higher
- Supabase or local PostgreSQL instance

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

Create a `.env` file in `backend/`:
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
DATABASE_URL="postgresql://postgres:password@localhost:5432/gradedai?schema=public"
DIRECT_URL="postgresql://postgres:password@localhost:5432/gradedai?schema=public"
JWT_SECRET=your_long_random_jwt_secret
GEMINI_API_KEY=your_google_gemini_api_key
CODE_EXECUTION_PROVIDER=piston
SANDBOX_API_URL=https://emkc.org/api/v2/piston
```

Sync Database Schema & Seed Data:
```bash
npx prisma generate
npx prisma db push
npm run seed
```

Start Development Server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
```

Create a `.env.local` file in `frontend/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start Development Server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

### Environment Variables Overview

| Variable Name | Layer | Required | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | Backend | Yes | Port for Express HTTP server (default: `5000`) |
| `NODE_ENV` | Backend | Yes | Environment mode (`development` \| `production`) |
| `FRONTEND_URL` | Backend | Yes | CORS allowed origin URL |
| `DATABASE_URL` | Backend | Yes | Supabase connection pooled PostgreSQL URI |
| `DIRECT_URL` | Backend | Yes | Supabase direct PostgreSQL URI for Prisma migrations |
| `JWT_SECRET` | Backend | Yes | Secret key for signing authentication tokens |
| `GEMINI_API_KEY` | Backend | Yes | Google Gemini API Key |
| `CODE_EXECUTION_PROVIDER` | Backend | Yes | Execution provider (`piston` \| `local`) |
| `SANDBOX_API_URL` | Backend | Yes | Piston API Sandbox endpoint URL |
| `NEXT_PUBLIC_API_URL` | Frontend | Yes | Public API Base URL consumed by Next.js client |

---

## 🚀 Deployment Architecture & Infrastructure

### Service Topology
- **Frontend Layer (Vercel)**:
  - Framework: Next.js 14 (App Router)
  - Hosted at: `https://ai-code-grading-portal.vercel.app`
  - Consumes Backend via `NEXT_PUBLIC_API_URL`
- **Backend Service Layer (Render Web Service)**:
  - Framework: Express.js on Node.js 20 (TypeScript)
  - Hosted at: `https://ai-code-grading-portal.onrender.com`
  - Configured with HTTP health check at `/api/health`
- **Database Layer (Supabase PostgreSQL)**:
  - Managed PostgreSQL 15 instance with Supavisor connection pooling
  - Schema managed via Prisma ORM (`DATABASE_URL` pooler and `DIRECT_URL` direct connection)

---

### Health & Readiness Model (`/api/health`)

The backend exposes a deterministic health check endpoint adhering to standard cloud probe specifications:

- **Healthy / Ready** (`HTTP 200`):
  ```json
  {
    "status": "ok",
    "timestamp": "2026-09-11T07:15:00.000Z",
    "environment": "production",
    "database": "connected",
    "sandboxProvider": "RemotePistonSandboxProvider",
    "aiProvider": "gemini"
  }
  ```
- **Degraded / Unavailable** (`HTTP 503`):
  ```json
  {
    "status": "degraded",
    "timestamp": "2026-09-11T07:15:00.000Z",
    "environment": "production",
    "database": "unavailable",
    "sandboxProvider": "RemotePistonSandboxProvider",
    "aiProvider": "gemini"
  }
  ```
> **Security Guarantee**: Raw PostgreSQL driver errors, internal tenant IDs, credentials, and connection strings are strictly kept within server-side logs and are **never** leaked in health check or API error responses.

---

### Database Provisioning & Seed Workflow

1. Configure connection strings in backend environment (`DATABASE_URL` and `DIRECT_URL`).
2. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
3. Push schema to PostgreSQL database:
   ```bash
   npx prisma db push
   ```
4. Seed demo users, coding challenges, and initial doubts:
   ```bash
   npm run seed
   ```

---

### Troubleshooting Infrastructure Issues

#### Supabase `FATAL: (ENOTFOUND) tenant/user postgres.<ref> not found`
- **Cause**: Supabase Free Tier projects are automatically paused after 7 days of query inactivity. When paused, the compute instance and direct DNS (`db.<ref>.supabase.co`) are suspended, and the Supavisor connection pooler deregisters the tenant identifier.
- **Resolution**:
  1. Open [Supabase Dashboard](https://supabase.com/dashboard) and locate the project.
  2. Click **Restore project** / **Resume** to reactivate the database compute.
  3. Allow 2–3 minutes for DNS propagation and pooler registration.
  4. If the project was deleted or replaced, copy the new connection pooling URI from **Project Settings > Database** and update `DATABASE_URL` and `DIRECT_URL` in the hosting environment (e.g., Render Environment Variables), then trigger a manual redeploy.

---

## 🔮 Future Roadmap

<details>
<summary><b>Click to expand planned features & platform roadmap</b></summary>

- [ ] **🏆 Competitive Leaderboards**: Global and problem-wise student rankings based on execution efficiency and pass ratios.
- [ ] **⚔️ Live Coding Contests**: Timed assessment modules with anti-cheat detection and real-time scoreboards.
- [ ] **🔍 Code Similarity & Plagiarism Detection**: AST-based plagiarism detection comparing student submissions against classmates.
- [ ] **📊 Advanced Analytics Dashboard**: Visual performance breakdown of class-wide error types and common algorithmic pitfalls.
- [ ] **📧 Push & Email Notifications**: Direct notifications to students via SendGrid / Nodemailer when doubts are resolved.
- [ ] **⚖️ Multi-LLM Benchmarking**: Side-by-side comparison selector for Gemini 1.5 Pro vs Claude 3.5 Sonnet vs OpenAI GPT-4o code feedback.

</details>

---

## 👨‍💻 Author

<table width="100%">
  <tr>
    <td width="20%" align="center">
      <img src="https://github.com/gagandeepsingh76.png" width="120px" style="border-radius: 50%;" alt="Gagandeep Singh"/><br/><br/>
      <b>Gagandeep Singh</b>
    </td>
    <td width="80%">
      <p><b>Full-Stack Developer & Software Engineer</b></p>
      <p>Specializing in AI-assisted developer tools, high-performance web applications, and modern cloud architectures.</p>
      <p>
        <a href="https://github.com/gagandeepsingh76">
          <img src="https://img.shields.io/badge/GitHub-gagandeepsingh76-181717?style=for-the-badge&logo=github" alt="GitHub"/>
        </a>
        &nbsp;
        <a href="mailto:2k23.it1a.2310612@gmail.com">
          <img src="https://img.shields.io/badge/Email-2k23.it1a.2310612%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/>
        </a>
        &nbsp;
        <a href="https://linkedin.com">
          <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn"/>
        </a>
      </p>
    </td>
  </tr>
</table>

---

## 🏁 Footer

<div align="center">

**If you find GradedAI helpful, please consider giving it a ⭐ star!**

[⬆️ Back to Top](#gradedai)

*Thank you for evaluating GradedAI.*

</div>
