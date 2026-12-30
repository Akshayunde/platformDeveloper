# CloudOps Developer Platform

CloudOps is an internal developer platform for inspecting service health. The Day 1 dashboard reports the availability of one local Express API. Only Dashboard is active. All other navigation entries are placeholders.

## Architecture

The npm workspace root coordinates two independent Node processes. Vite serves React on port 5173 and forwards `/api` requests to Express on loopback port 5000. Both applications consume a TypeScript response contract from `@cloudops/shared`. The browser checks the endpoint on load, on refresh, and every 30 seconds. Requests time out after five seconds.

`GET /api/v1/health` returns HTTP 200 and the following JSON.

```json
{ "status": "UP", "service": "cloudops-platform", "version": "1.0.0" }
```

This endpoint reports process availability only. PostgreSQL is planned and requires no installation or credentials today.

## Folder structure

```text
cloudops-platform/
  apps/
    backend/
      src/
        app.ts              Express application for tests and runtime
        server.ts           HTTP listener
        config/             Environment validation
        routes/             Versioned API routing
        controllers/        HTTP handlers
        services/ middleware/ utils/ types/
      tests/                Node integration tests
    frontend/
      src/
        main.tsx            React entry point
        components/ layouts/ pages/
        hooks/ services/ types/
  packages/shared/          Shared type declarations
  infrastructure/           Terraform, Kubernetes, Docker, Ansible placeholders
  monitoring/               Prometheus and Grafana placeholders
  gitops/argocd/            Reserved for GitOps
  .github/workflows/        Reserved for automation
  scripts/ docs/            Reserved for utilities and documentation
```

## Installation

Install Node.js 24 LTS with npm. Start in the Git checkout containing the `cloudops-platform` folder. Install dependencies once at the workspace root. No global TypeScript or Vite installation is needed.

### Windows 11 PowerShell

```powershell
Set-Location .\cloudops-platform
node --version
npm.cmd --version
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm.cmd install
npm.cmd run dev
```

In a second PowerShell window, check the API.

```powershell
Invoke-RestMethod http://localhost:5000/api/v1/health
```

### Ubuntu

```bash
cd cloudops-platform
node --version
npm --version
test -e .env || cp .env.example .env
npm install
npm run dev
```

In another terminal, check the API.

```bash
curl -fsS http://localhost:5000/api/v1/health
```

Open [Dashboard](http://localhost:5173) and confirm that the service is operational. Press Ctrl+C in the original terminal to stop both processes.

## Configuration

The root `.env` is optional. Defaults are `PORT=5000` and `FRONTEND_PORT=5173`. Choose distinct, available ports between 1 and 65535. Restart both apps after changing ports and adjust the URLs accordingly. Keep credentials out of browser code and version control.

## Development commands

Run these from `cloudops-platform/`. PowerShell users can substitute `npm.cmd` for `npm`.

| Command                     | Purpose                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------- |
| `npm install`               | Install workspace dependencies and synchronize the lockfile                           |
| `npm ci`                    | Reinstall exactly from the lockfile in a clean checkout                               |
| `npm run dev`               | Start both development servers with change detection                                  |
| `npm run build`             | Compile Express and type-check and bundle React into their respective `dist/` folders |
| `npm run lint`              | Run ESLint with zero warnings allowed                                                 |
| `npm run format`            | Rewrite supported source and documentation files with Prettier                        |
| `npm run test`              | Exercise the Express endpoint on an ephemeral port                                    |
| `npm start -w apps/backend` | Run the compiled API after building                                                   |

The frontend build contains static assets. When serving them separately, route same-origin `/api` traffic to Express. Vite's proxy runs during development only.

## Future roadmap

1. Define identity and access boundaries.
2. Design the application catalog and PostgreSQL schema.
3. Plan infrastructure, deployment workflows, and observability.
4. Evaluate assistant integrations after access controls are established.

These items are outside the Day 1 implementation.
