# Copilot Instructions: Nike Store

## Project goal
Evolve the existing static Nike store into a full e-commerce app with a customer site, customer dashboard, and admin dashboard. Work strictly phase by phase as listed in `docs/PLAN.md`. Do not add features outside the current phase unless asked.

## Locked stack (do not change without explicit approval)
- Runtime: Node.js 20+ with Express 4
- Database: SQLite via `better-sqlite3`, schema in `server/db/schema.sql`
- Auth: `bcryptjs` for password hashing, `jsonwebtoken` in an httpOnly cookie
- Frontend: vanilla HTML, CSS, and JavaScript (ES modules). No React, no bundler, no TypeScript.
- Charts (admin only): Chart.js loaded from a CDN
- Tests: Node's built-in `node:test` with `supertest`
- Currency: Indian Rupees, always formatted as `₹3,000` using `Intl.NumberFormat('en-IN')`

## Folder layout
- `server/` backend: `index.js` (entry), `routes/`, `controllers/`, `db/`, `middleware/`, `services/`
- `public/` customer frontend: `index.html`, `css/`, `js/`, `images/`
- `public/admin/` admin dashboard pages
- `public/account/` customer dashboard pages
- `tests/` automated tests mirroring the server folder structure
- `docs/PLAN.md` the roadmap; check off tasks there as they finish

## Coding rules
1. Keep changes small and focused on the current task. Show the diff and explain what changed.
2. Never put secrets in code. Read them from `process.env` and document them in `.env.example`.
3. All database access goes through `server/db/` functions. Routes never write raw SQL.
4. Use parameterized queries only. Never concatenate user input into SQL.
5. Escape all user-provided text before inserting it into HTML. Prefer `textContent` over `innerHTML`.
6. Validate every request body on the server, even if the frontend validates too.
7. Return errors as `{ "error": "message" }` with a correct HTTP status code.
8. Admin routes must use the `requireAdmin` middleware. Customer routes must use `requireAuth`.
9. Use `async/await` and handle errors with try/catch or an Express error middleware.
10. Every new backend route needs at least one test in `tests/`.
11. Keep the existing visual design (black, white, and gradient slider). Reuse existing CSS classes before adding new ones.
12. Add accessible markup: real `<button>` elements for clickable controls, `alt` text on images, and labels on inputs.
13. Do not use `alert()`. Use the shared toast helper in `public/js/ui/toast.js`.
14. Use `const` by default. Use JSDoc comments on exported functions.

## Things to avoid
- Do not store card numbers, CVV, or full payment details anywhere. Payments go through a gateway (Razorpay) in a later phase.
- Do not rewrite working code just to restyle it unless the task asks for it.
- Do not introduce new dependencies without saying why and listing them in the response.
