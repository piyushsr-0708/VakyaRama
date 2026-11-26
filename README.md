# VākyaRama

VākyaRama is a connected software platform for exploring Rāmakathā through Discover, Explorer, Quest, and Animate. This repository contains the initial responsive application shell, a frontend-only Discover conversation prototype, and a minimal health-check API. Explorer, Quest, and Animate remain clearly labelled placeholders.

GitHub repository: <https://github.com/piyushsr-0708/VakyaRama>

The Valmiki Ramayana and Ramcharitmanas are distinct textual traditions. The scaffold keeps those identities visible and does not combine their accounts. It includes no source passages, research dataset, AI model, retrieval system, or generated media.

## Technology stack

- Frontend: Next.js 16, React 19, TypeScript, App Router, ESLint.
- Backend: Python 3.11+, FastAPI, Uvicorn.
- Frontend testing: Vitest, jsdom, and Testing Library.
- API testing: pytest with HTTPX ASGI transport.

The pinned package versions are recorded in `apps/web/package.json` and `services/api/pyproject.toml`.

## Repository structure

```text
apps/web/                 Next.js app, shared components, and module routes
services/api/app/         FastAPI entry point, versioned routes, and config
services/api/tests/       Backend API tests
docs/                     Architecture notes
```

## Frontend setup

Requires Node.js 20.9 or later and npm. From `apps/web/`:

```powershell
npm install
npm run dev
```

Open <http://localhost:3000>. Production and quality commands:

```powershell
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

## Backend setup

Requires Python 3.11 or later. From the repository root:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e ".\services\api[dev]"
python -m uvicorn app.main:app --app-dir services/api --reload
```

The API is available at <http://127.0.0.1:8000>. Health check: <http://127.0.0.1:8000/api/v1/health>. Interactive API documentation: <http://127.0.0.1:8000/docs>.

The CORS origin defaults to `http://localhost:3000`. To change it, set `VAKYARAMA_FRONTEND_ORIGIN` in the environment before starting the API.

Run backend tests from the repository root with:

```powershell
python -m pytest services/api/tests
```

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the initial application boundaries and the planned role of shared services. The scaffold makes no production database, authentication, hosting, or AI integration decisions.
