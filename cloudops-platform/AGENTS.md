# Repository Guidelines

## Scope and architecture

Work from `cloudops-platform/`. Use npm workspaces and maintain a single root lockfile. Keep the Day 1 implementation limited to the dashboard and health API. Leave inactive navigation disabled and preserve `.gitkeep` files until their directories contain real files. Add integrations or infrastructure only when explicitly requested.

## Coding standards

Work as a senior platform engineer and full-stack developer. Make routine decisions independently, edit files directly, and ask questions only when blocked. Preserve existing behavior and data. Obtain approval before destructive operations.

Use strict TypeScript, small focused modules, and SOLID principles. Deliver complete implementations without unfinished stubs or unnecessary TODOs. Use PascalCase for React components, camelCase for functions, and a `use` prefix for hooks. Follow Prettier for indentation and quotes.

Keep Express setup in `apps/backend/src/app.ts` and listener startup in `server.ts`. Use explicit `.js` extensions for relative backend imports. Keep routing, HTTP handling, and business logic separate. Place React views in `pages/`, reusable UI in `components/`, and network calls in `services/`. Share API types through `packages/shared`.

## Configuration and security

Validate environment values and external responses. Handle errors without exposing internals. Document configuration changes in `.env.example` and README.md. Never commit secrets or expose them through Vite variables.

## Verification and review

Install required dependencies with npm in the appropriate workspace. Add Node tests under `apps/backend/tests/*.test.ts` and include them in the backend test script. Use ephemeral ports and close listeners after tests.

Run `npm run format`, `npm run lint`, `npm test`, and `npm run build`. Fix failures and repeat affected checks. Verify UI changes against the live API. Summarize changes and identify any untested behavior.

Use concise imperative commit subjects. Describe the purpose and verification in pull requests, link related issues, and include screenshots for visible changes.
