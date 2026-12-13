# HireCode — Learning Log

## 01 — Server setup
- Built an Express 5 server in `server/` with a `GET /api/health` route.
- npm basics: `package.json`, dependencies vs devDependencies, npm scripts (`dev`, `start`).
- Middleware is `(req, res, next)`, and order matters; error middleware has 4 args `(err, req, res, next)`.
- Routes map URLs, controllers hold logic. This separation keeps features clean as the app grows.
- Config comes from env variables via dotenv; `.env` stays out of git, `.env.example` documents it.
- Health check endpoints are used by load balancers and Kubernetes probes.
