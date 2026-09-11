# Production Database Incident Report: Forensic Audit & Remediation

**Incident ID**: INC-20260911-DB-01  
**Target Application**: GradedAI LMS Portal  
**Production URL**: [https://ai-code-grading-portal.vercel.app](https://ai-code-grading-portal.vercel.app)  
**Backend Endpoint**: [https://ai-code-grading-portal.onrender.com](https://ai-code-grading-portal.onrender.com)  
**Classification**: High Severity (Production Database Outage & Information Exposure)  
**Status**: Application Hardened & Verified Locally | Production Cloud Action Required  

---

## 1. Observed Symptoms
- The frontend deployment at `https://ai-code-grading-portal.vercel.app` loads its shell and static assets, but all database-backed functionalities (authentication, loading demo accounts, problem fetching, code execution submission, doubts, and teacher reviews) fail.
- Live query to `/api/health` returned:
  ```json
  {
    "status": "ok",
    "timestamp": "2026-09-11T07:10:18.931Z",
    "environment": "production",
    "database": "unhealthy: \nInvalid `prisma.$queryRaw()` invocation:\n\n\nError querying the database: FATAL: (ENOTFOUND) tenant/user postgres.phjrtqybpbukgymropyt not found",
    "sandboxProvider": "RemotePistonSandboxProvider",
    "aiProvider": "gemini"
  }
  ```
- Public requests to `/api/problems` and `/api/auth/demo-users` returned:
  ```json
  {"error":"\nInvalid `prisma.problem.findMany()` invocation:\n\n\nError querying the database: FATAL: (ENOTFOUND) tenant/user postgres.phjrtqybpbukgymropyt not found"}
  ```

---

## 2. Evidence Collected
- **[CONFIRMED FACT] Direct Supabase DNS Resolution**: A DNS resolution request for `db.phjrtqybpbukgymropyt.supabase.co` returns `DNS_ERROR_RCODE_NAME_ERROR` (NXDOMAIN). The hostname has no active A or AAAA records in public DNS.
- **[CONFIRMED FACT] Regional Pooler Handshake Probing**: Raw TCP PostgreSQL protocol startup packets (`version 3.0`, `user: postgres.phjrtqybpbukgymropyt`, `database: postgres`) sent to Supabase connection poolers across multiple AWS regions (`aws-0-us-east-1`, `aws-0-ap-south-1`, `aws-0-eu-central-1`, `aws-0-us-west-1` on port 6543) all returned:
  `SQLSTATE XX000: (ENOTFOUND) tenant/user postgres.phjrtqybpbukgymropyt not found`.
- **[CONFIRMED FACT] Codebase Inspection**: There are no hardcoded credentials or database hostnames committed to the repository. The project correctly reads `DATABASE_URL` and `DIRECT_URL` via environment variables.
- **[CONFIRMED FACT] Health Check Semantic Defect**: `/api/health` was hardcoded to return HTTP 200 with `status: "ok"` regardless of whether `prisma.$queryRaw` threw an exception.
- **[CONFIRMED FACT] Information Disclosure**: Both the health check and the central error handler returned `err.message` verbatim to public HTTP clients, leaking internal PostgreSQL driver traces, query structures, and the Supabase tenant identifier.
- **[CONFIRMED FACT] Local Integration & Schema Validation**: When connected to an active PostgreSQL database instance, running `npx prisma db push`, `npm run seed`, and executing all API endpoints resulted in 100% pass rates across authentication, problem fetching, code execution, test results, doubts, and teacher reviews.

---

## 3. Confirmed Root Cause
The production database connection failure is caused by an **unreachable database tenant/host**:
The Supabase connection pooler (Supavisor) cannot resolve tenant `postgres.phjrtqybpbukgymropyt` because the underlying project is either:
1. **Paused** by Supabase due to inactivity (standard behavior on Free Tier projects without traffic), which tears down compute instances and DNS entries.
2. **Deleted or decommissioned** in the Supabase organization.
3. **Mismatched** with the production deployment environment if a new database project was created but the Render backend was never updated with the new `DATABASE_URL`.

---

## 4. Contributing Factors
1. **Absence of Cloud Health-Probing Semantics**: Returning HTTP 200 `{ status: "ok" }` when the database was dead prevented deployment health checks and monitoring tools from triggering alerts.
2. **Missing Postinstall Generation**: `backend/package.json` lacked a `"postinstall": "prisma generate"` hook, introducing build fragility across CI/CD deployments.
3. **Permissive Error Handler**: Production error handling did not sanitize database driver exceptions, leaking internal error strings to external callers.

---

## 5. Changes Made
1. **Health Check Endpoint Overhaul** (`backend/src/routes/healthRoutes.ts`):
   - Implemented standard readiness contract: returns `HTTP 200` with `status: "ok"` and `database: "connected"` when healthy.
   - Returns `HTTP 503` with `status: "degraded"` and `database: "unavailable"` when the database cannot be queried.
   - Sanitized all outputs: technical error messages are logged server-side only and never exposed in the response.
2. **Global Error Sanitization** (`backend/src/middleware/errorHandler.ts`):
   - In production mode, Prisma and PostgreSQL connection errors are intercepted and replaced with user-safe error messages (`"Database service is temporarily unavailable. Please try again shortly."`).
3. **Deployment Build Pipeline Hardening** (`backend/package.json`):
   - Added `"postinstall": "prisma generate"`.
   - Updated `"build": "prisma generate && tsc"`.
4. **Frontend Resilience** (`frontend/components/ColdStartBanner.tsx` & `frontend/app/dashboard/page.tsx`):
   - `ColdStartBanner` now validates that `database === 'connected'` before clearing.
   - Dashboard infrastructure card dynamically changes color and icon (green CheckCircle vs amber AlertCircle) depending on database connectivity status.
5. **Comprehensive Automated Test Coverage** (`backend/tests/`):
   - Added tests for HTTP 200 vs 503 health responses.
   - Added tests for information leak prevention in error handlers.
   - Added tests for authentication, problem retrieval, and grading workflows.

---

## 6. Files Changed
- `backend/package.json`
- `backend/src/routes/healthRoutes.ts`
- `backend/src/middleware/errorHandler.ts`
- `frontend/components/ColdStartBanner.tsx`
- `frontend/app/dashboard/page.tsx`
- `backend/tests/health_and_resilience.test.ts` *(new)*
- `backend/tests/grading_and_auth.test.ts` *(new)*
- `backend/tests/e2e_database.test.ts` *(new)*
- `README.md`
- `production_database_incident_report.md` *(new)*

---

## 7. Database Changes
- No schema changes were required. The existing Prisma schema (`prisma/schema.prisma`) is fully compatible with PostgreSQL 15/18 and was successfully verified via `prisma db push` and `prisma/seed.ts`.

---

## 8. Deployment Changes
- Added automatic Prisma client generation to `package.json` scripts (`postinstall` and `build`).

---

## 9. Health-Check Improvements
- Separate application status and dependency status.
- Strict HTTP status code mapping: `200` (ready) vs `503` (degraded).
- Zero technical error leakage in public JSON payloads.

---

## 10. Security Improvements
- Prevented leakage of raw connection errors, tenant references, hostnames, and potential credential fragments.
- Validated prompt injection protection in Gemini AI provider workflows.

---

## 11. Tests Executed
| Test Suite | Tests | Result |
| :--- | :--- | :--- |
| `tests/workflow.test.ts` | 2 | Passed |
| `tests/security.test.ts` | 2 | Passed |
| `tests/health_and_resilience.test.ts` | 3 | Passed |
| `tests/grading_and_auth.test.ts` | 4 | Passed |
| `tests/e2e_database.test.ts` | 9 | Passed |
| **Total** | **20** | **20 Passed (0 Failed)** |

- Backend typecheck: `npm run type-check` (Passed, 0 errors).
- Backend build: `npm run build` (Passed, 0 errors).
- Frontend production build: `npm run build` (Next.js 14.2.35 optimized build passed, 0 errors).

---

## 12. Production Verification Results
- **Frontend URL**: `https://ai-code-grading-portal.vercel.app` loads successfully (HTTP 200/307 to `/login`).
- **Render Backend URL**: `https://ai-code-grading-portal.onrender.com/api/health` responds, currently displaying the unpaused/unregistered tenant error from Supabase.
- **Verification of Cloud Cause**: Supabase pooler rejects tenant `postgres.phjrtqybpbukgymropyt` with `XX000 ENOTFOUND`.

---

## 13. Remaining Risks
- The deployed Render backend cannot communicate with PostgreSQL until the project administrator resumes the Supabase project or updates `DATABASE_URL` in the Render dashboard.

---

## 14. Recommended Preventive Measures
1. **Set Up Activity Ping**: Configure a scheduled GitHub Action or cron worker to query `/api/health` periodically, preventing automatic inactivity pause on Supabase Free Tier.
2. **Upgrade Supabase Tier / Pro Plan**: Avoid automatic pausing of production databases.
3. **Environment Sync Checklists**: Ensure environment variable updates on Render and Vercel are tracked when database infrastructure changes.
