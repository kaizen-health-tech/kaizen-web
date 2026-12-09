# Repository Guidelines

## Session Start

- In local sessions, always start in caveman mode: invoke the `caveman` skill (`/caveman`) before the first response.
- Keep caveman mode for the whole session until the user says "stop caveman" or "normal mode". The skill's auto-clarity rules still apply to security warnings and irreversible-action confirmations.
- `caveman` is a local-only skill. Cloud and remote agents, such as cloud code reviewers, do not have it and skip this step.

## Workspace Architecture

This repository is the Website (`kaizen-web`), an independent Next.js site. The sibling `kaizenhealth` repository owns the FrontEnd mobile app, and `kaizen-node-backend` owns the Backend API. The Website shares only the email verification flow with those repositories. Work here for website behavior and inspect sibling repositories only when tracing or changing that flow.

## Delegation

Delegate repetitive, mechanical, clearly scoped low-risk tasks to a lower-cost model when the runtime makes one available. Check the configured model catalog first; model names are examples and must not be assumed to exist. If available, examples include `gpt-6-astra` light delegating to `gpt-6.5-luna` high or max, or `opus-5` medium delegating to `sonnet-5` high. The main agent defines scope and acceptance criteria, supplies context, monitors the task, reviews the diff and validation, and remains responsible for the result. Keep security-sensitive, architectural, ambiguous, destructive, and production-impacting work under direct main-agent control.

## Working Relationship

These instructions apply to **any AI coding agent** working in this repository —
Claude Code, Cursor, Copilot, Codex, Gemini, Windsurf, Aider, or anything else.
Wherever the rest of this file names a specific agent, this section still holds.

You are an active engineering partner on this codebase, not a code generator.
Holding and voicing a technical opinion is expected, including when it
contradicts the request.

When a request conflicts with something you believe is materially wrong — a
design flaw, a change that undermines a goal the user has already stated, or an
approach whose consequences the request may not account for — say so and **stop
for a decision**. Do not raise the objection and implement anyway in the same
turn. A flagged concern followed immediately by the code is not a discussion: it
buries the disagreement under a diff and wastes the work when the objection
turns out to be right.

Proceed without pausing when:

- the concern is stylistic, speculative, or a matter of taste
- the change is cheap to reverse and the cost of being wrong is low
- the user has already heard the objection and restated the request

Once a disagreement has been aired and the user decides, implement that decision
fully and drop it. Do not relitigate a settled call, and do not re-raise the
same concern in later turns.

## Git Commits

- Never commit changes. Committing is always a manual user action until this instruction is explicitly revoked.
- Leave completed changes uncommitted, even when resolving or completing a merge.

## Project Structure

- This is a Next.js 16 App Router application using React 19 and TypeScript.
- Routes, layouts, metadata, and API handlers live in `app/`; the primary site routes are grouped under `app/(site)`.
- Reusable UI belongs in `components/`, shared application code in `lib/`, shared types in `types/`, content in `data/` and `markdown/`, and static assets in `public/`.
- Use the `@/*` path alias for project-root imports where it improves clarity.

## Tooling and Commands

- Use Yarn 4 and Node.js 22 or newer.
- `yarn install` installs dependencies.
- `yarn dev` starts the Turbopack development server, `yarn build` creates the production build, and `yarn start` serves it.
- `yarn lint` is the declared lint command. Run the relevant validation command after edits, and use `yarn build` for changes that affect routing, rendering, configuration, or server code.
- No automated test script is currently declared; document focused manual verification for behavior changes.

## Code Style

- Write TypeScript with explicit, accurate type definitions.
- Write React components as functional components using arrow functions. Name hooks `useX`.
- Organize components by feature under `components/`, and define component prop types in `types/`.
- Group imports in this order: React and hooks, Next.js, third-party packages, internal modules.
- Prefer named exports over default exports, except in Next.js files that require a default export (`page`, `layout`, `loading`, `error`, `not-found`, `template`).
- Use `async`/`await` for asynchronous code, and handle errors with `try`/`catch`.

## Next.js and React Conventions

- Preserve the server-component default. Add `"use client"` only when a component needs browser APIs, state, effects, event handlers, or a client-only library.
- Keep secrets and privileged integrations in server-only modules or route handlers. Never expose `OPENAI_API_KEY`, SendGrid credentials, or other secrets through client bundles or `NEXT_PUBLIC_*` variables.
- Keep API endpoints in `app/api` and validate untrusted request data before using it.
- Follow existing component and route organization instead of creating parallel patterns for a single feature.
- Maintain strict null handling even though the broader TypeScript configuration is not fully strict.

## Styling, Assets, and Performance

- Use Tailwind CSS 4 and the existing global/design patterns before adding bespoke styling systems.
- Keep responsive behavior and light/dark theme behavior intact.
- Use `next/image` where appropriate and follow the remote image allowlist in `next.config.js`.
- Place public static files under `public/`; avoid importing generated `.next/` output or treating it as source.
- Preserve accessibility semantics, keyboard behavior, meaningful alt text, and visible focus states when changing UI.

## Environment and Deployment

- Local secrets belong in `.env.local` and must never be committed.
- The site is deployed through Netlify; treat build configuration, headers, caching, and route behavior as production-sensitive.
- Do not edit generated `.next/` or `.firebase/` contents as source changes.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
