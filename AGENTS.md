# Agent Coding Guidelines (AGENTS.md)

This document contains rules and conventions for AI coding agents operating within this repository.
Please read and adhere to these guidelines to ensure consistency, safety, and correctness when manipulating this codebase.

## 1. Repository Overview

- **Framework:** AdonisJS v7 (Node.js)
- **Language:** TypeScript (ES Modules, `"type": "module"` in `package.json`)
- **Testing Framework:** Japa
- **ORM:** Lucid (`@adonisjs/lucid`)
- **Authentication:** `@adonisjs/auth` with Access Tokens.
- **Validation:** VineJS (`@vinejs/vine`)

## 2. Agent Core Directives

- **Do not guess:** Before modifying any file, always read its contents and examine surrounding code/context.
- **Absolute Paths:** When utilizing filesystem tools, always use absolute paths starting from the project root.
- **Verification:** After significant changes, ALWAYS run the project's typechecker, linter, and tests to verify correctness.
- **No extra files:** Do not proactively create documentation files unless explicitly requested by the user.
- **Idiomatic Code:** Always mimic the existing style (naming, formatting, abstractions) rather than introducing your own preferences.

## 3. Build, Lint, and Test Commands

Whenever you edit files, utilize the following commands to verify your changes:

### Build and Run

- **Start Dev Server (HMR):** `npm run dev` (runs `node ace serve --hmr`)
- **Build for Production:** `npm run build` (runs `node ace build`)
- **Start Production Build:** `npm run start` (runs `node bin/server.js`)

### Linting and Type Checking

- **Type Check:** `npm run typecheck` (runs `tsc --noEmit`). Do this frequently to verify TS integrity.
- **Lint Code:** `npm run lint` (runs `eslint .`)
- **Format Code:** `npm run format` (runs `prettier --write .`)

### Testing (Japa)

- **Run All Tests:** `node ace test` or `npm run test`
- **Run a Single Test File:** `node ace test --files <path-to-file>`
  - _Example:_ `node ace test --files tests/functional/auth.spec.ts`
- **Run Tests by Suite:** `node ace test functional` or `node ace test unit`
- **Run Tests by Tag/Group:** Use `--tags` or `--groups` flag.

## 4. Code Style & Guidelines

### 4.1. Imports and Modules

- **Subpath Imports:** This project heavily relies on Node.js subpath imports configured in `package.json`.
  - NEVER use relative imports (e.g., `../../models/user`) when a subpath exists.
  - USE `#models/*`, `#controllers/*`, `#services/*`, `#middleware/*`, `#validators/*`.
  - _Example:_ `import User from '#models/user'`
- **ES Modules:** The project uses ESM. Imports from third-party libraries should align with ESM syntax.
- **Adonis Core:** Import types and core functionalities directly from `@adonisjs/core/...` (e.g., `import { HttpContext } from '@adonisjs/core/http'`).

### 4.2. Formatting & Syntax

- **Prettier/ESLint:** The codebase uses `@adonisjs/prettier-config` and `@adonisjs/eslint-config`.
- **Quotes:** Use single quotes `'` for strings.
- **Semicolons:** Omit semicolons at the end of statements (handled by Prettier).
- **Indentation:** 2 spaces.

### 4.3. Naming Conventions

- **Controllers/Classes:** PascalCase for class names and filenames when applicable, though Adonis often prefers `snake_case` for filenames (e.g., `auth_controller.ts` contains `class AuthController`).
- **Methods/Variables:** camelCase for variables, properties, and method names.
- **Database Tables:** snake_case (plural).
- **Models:** PascalCase (singular).

### 4.4. Types and TypeScript

- Leverage TypeScript strictly. Avoid `any` at all costs; use explicit types or let TS infer them.
- Use interface or type aliases for complex objects.
- In AdonisJS controllers, utilize the strongly typed `HttpContext` which provides `request`, `response`, `auth`, etc.

## 5. Architecture & Patterns

### 5.1. Controllers

- Controllers are classes containing async methods representing route handlers.
- They accept `HttpContext` as the primary argument (often destructured: `{ request, response, auth }`).
- Do not put excessive business logic in controllers; delegate to Services if complexity grows.

### 5.2. Database & ORM (Lucid)

- Use Lucid models (`#models/*`) for data interaction instead of raw SQL queries when possible.
- Use `.findBy`, `.create`, `.update`, `.delete` for standard operations.
- _Example:_ `const user = await User.findBy('email', data.email)`

### 5.3. Authentication

- Retrieve the authenticated user using `auth.getUserOrFail()` within a controller.
- Use `User.accessTokens.create(user)` for generating access tokens for API usage.
- Use `User.verifyCredentials(email, password)` for validating logins.

### 5.4. Error Handling and Responses

- Never throw raw errors if they are meant for the client; instead, use the `response` object to return proper HTTP statuses.
- Common helpers: `response.ok()`, `response.created()`, `response.badRequest()`, `response.unauthorized()`, `response.notFound()`.
- Return standardized JSON structures.
- _Example:_ `return response.badRequest({ message: 'Invalid credentials' })`

### 5.5. Validation (VineJS)

- Use VineJS (`#validators/*`) for payload validation. Do not validate manually in controllers.

## 6. External Tools and Prompts

- Currently, no specific `.cursorrules` or `.github/copilot-instructions.md` are defined. If utilizing these editors, fallback strictly to the rules defined in this `AGENTS.md` file.
