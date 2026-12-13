# HireCode — Project Instructions for Claude

## About the project
HireCode is a Live Technical Interview & Assessment Platform with isolated code execution.
Tagline: "Hire developers by how they code."

Users:
- Candidate: attempts tests, writes and runs code
- Interviewer: conducts live interviews, adds notes and ratings
- Admin/Recruiter: creates problems and assessments, views reports

## Tech stack
- Frontend: React (Vite) + Tailwind CSS + shadcn/ui + React Router + Monaco Editor
- Backend: Node.js + Express (JavaScript, CommonJS)
- Database: MongoDB + Mongoose
- Real-time: Socket.io (+ Yjs for shared editor)
- Execution: Docker + Redis + BullMQ + worker service
- DevOps (later): Kubernetes, AWS, Terraform, GitHub Actions, Prometheus + Grafana

## Features (build in this order)
1. Auth: signup/login with JWT, roles (candidate, interviewer, admin)
2. Problem Bank: problems with title, description, difficulty, tags,
   visible + hidden test cases (admin can create/edit)
3. Coding Workspace: problem on left, Monaco editor on right,
   language select (JavaScript, Python, C++, Java), output panel
4. Code Execution: Run (custom input) and Submit (hidden tests),
   verdicts: Accepted, Wrong Answer, Time Limit Exceeded,
   Runtime Error, Compilation Error, with time and memory
5. Queue + Workers: submissions go to a Redis/BullMQ queue,
   workers run code in isolated Docker containers with limits
6. Assessments: recruiter creates a timed test, shares invite link,
   candidate attempts it, auto-scoring and report
7. Live Interview Room: shared real-time editor, chat,
   interviewer private notes and rating
8. Anti-cheat: tab-switch and paste detection shown in reports
9. Dashboards: candidate progress, recruiter analytics
10. DevOps: Kubernetes, AWS deploy, CI/CD, monitoring, load testing

## Folder structure (monorepo)
- client/  → React frontend
- server/  → Express API
- worker/  → code execution engine
- docker/  → language runtime images
- infra/   → Kubernetes + Terraform (later)
- docs/    → architecture, screenshots

## About me (the developer)
- I am a fresher. I know JavaScript basics and learned MERN earlier; I am revising.
- I am also doing an AWS + DevOps course.
- I must be able to explain every part of this project in interviews.
- I am on Windows (PowerShell), 8 GB RAM.

## How to work with me (IMPORTANT)
1. Build only ONE feature at a time. Never build the whole project in one go.
2. Before coding, show a short plan of what files you will create/change.
3. After each feature:
   - Explain every file in simple Hinglish (Hindi + English mix).
   - Give 3 interview questions about this feature with short answers.
   - Give me ONE small task to do myself without AI, to check my understanding.
   - Suggest a git commit message.
   - Save the full explanation in docs/notes/NN-<feature>.md
     (01-server-setup.md, then 02-, 03-, ...) with these sections:
     1. Kya banaya (simple Hinglish)
     2. Har file ka kaam
     3. Naye concepts (simple explanation + example)
     4. Kaise test karein (steps)
     5. Interview Questions: 5 main questions, each with 2-3 cross
        questions ("kyun?", "agar X ho toh?", "alternative kya tha?"),
        short answers in English that I can speak in interviews
     6. Common mistakes / bugs
     7. Mera task (khud karna hai, bina AI ke)
     8. Commit message
4. Write clean, readable code with short comments. Prefer simple over clever.
5. Never put secrets in code. Use .env and keep it in .gitignore.
6. The code execution engine (worker/ + docker/) is the core of the project:
   build it step by step and teach me while building, do not just dump code.

## UI/UX standards
- Dark theme by default, light mode toggle.
- Use shadcn/ui components, Lucide icons, subtle Framer Motion animations.
- Every page needs: loading skeletons, empty states, error states, toast notifications.
- Coding workspace: resizable split panels (problem | editor | output), Ctrl+Enter to run.
- Fully responsive.

## Coding standards
- camelCase for variables and functions, PascalCase for React components.
- REST API routes under /api (e.g. /api/auth/login, /api/problems).
- Consistent API response format: { success, data, message }.
- Proper error handling with try/catch and a central error middleware.

## Teaching rules (I am learning while building)
- When a new concept/library comes for the first time (e.g. middleware,
  JWT, bcrypt, Mongoose schema), explain it simply BEFORE using it.
- Before installing any package, tell me what it does and why we need it.
- After each feature, tell me exactly how to test it myself
  (Thunder Client/Postman steps or browser steps).
- Code and comments in English, explanations to me in Hinglish.
- Use JavaScript only (no TypeScript for now).

## Safety rules
- Never run git commit or git push without asking me first.
- Never delete or overwrite existing files without asking me first.
- Keep commits small: one feature = one commit.
- Never hardcode passwords, API keys or connection strings.

## Security basics (must follow in every feature)
- Hash passwords with bcrypt, never store plain passwords.
- Validate all user input on the backend.
- Use helmet, CORS config and rate limiting on the API.
- Docker code execution: no network access, CPU/memory/time limits,
  non-root user, read-only filesystem, auto-remove container after run.

## My system limits
- Windows laptop with 8 GB RAM: keep things lightweight.
- Use MongoDB Atlas (free tier) for the database.
- Don't run too many Docker containers at once during development.

## Progress tracking
- Maintain a PROGRESS.md file in the root with a checklist of features
  (done / in progress / next). Update it after every feature.
- Maintain a LEARNING.md file: after each feature, add 5-6 lines
  on what was built and the key concepts learned.
- At the start of every new session, read PROGRESS.md first
  so we continue from where we stopped.

  - Save each feature's full explanation in docs/notes/NN-feature-name.md
  with sections: what was built, files, concepts, testing, 5 interview
  questions + 2-3 cross questions each, common mistakes, my task, commit message.
  