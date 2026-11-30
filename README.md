# Frontend Engineering Showcase

A portfolio case study focused on frontend architecture and engineering practices for a business application. The repository demonstrates an application shell and integration foundations; the home screen uses sample content and is not a finished product workflow.

## Implemented scope

- Application shell with a responsive sidebar, navigation, layout components, and loading skeletons.
- Semantic design tokens and reusable UI components.
- Modal state management with Zustand.
- Form structure and client-side validation using React Hook Form and Zod.
- Same-origin server-side API proxy utilities and an HTTP client setup.
- An OpenAPI and Orval workflow configured to generate React Query hooks and schemas.
- Local quality checks for navigation, tokens, modal state, proxy behavior, and login/logout structure.

## Tech stack

| Area | Technologies |
|---|---|
| Framework | Next.js App Router, React |
| Language | TypeScript (strict) |
| Styling and UI | Tailwind CSS, shadcn/ui, Radix UI |
| Forms and validation | React Hook Form, Zod |
| Server state and local state | TanStack Query, Zustand |
| API tooling | OpenAPI, Orval |
| Code quality | Biome, TypeScript, Node.js assertion scripts |
| Package manager | pnpm |

## Scope and limitations

- The home screen is a composition template with sample data; its buttons and controls do not implement business actions or persistence.
- Authentication is not production-ready. The login flow is demonstrative, and protected-route enforcement is not implemented.
- The OpenAPI generation workflow is configured, but a generated API client is not included in the repository.
- The domain checks verify specific structural invariants. They do not replace browser-based or end-to-end testing.

These limitations are documented so the code can be evaluated for what it actually demonstrates: frontend structure, integration groundwork, reusable UI, and maintainable quality checks.

## Run locally

Requires Node.js 22+ and pnpm.

```bash
./scripts/dev-setup.sh
pnpm dev
```

The development server runs at `http://localhost:3000`.

## Quality checks

```bash
pnpm check:ci
pnpm typecheck
pnpm verify
```

`pnpm verify` combines linting, type checking, and the repository's domain-specific checks. The CI workflow currently runs a subset of the local checks; the assertion scripts cover their stated invariants only.

## Project structure

```text
src/
  app/          routes and route handlers
  components/   shared layout and UI components
  features/     feature pages and domain code
  lib/          tokens, navigation, auth-cookie and HTTP utilities
  stores/       modal state
scripts/        setup and domain-specific checks
```
