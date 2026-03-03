# AGENTS.md

## Project Overview

This is a **Next.js 15** (App Router) dashboard application for **Currio**, utilizing **React 19**, **Tailwind CSS**, and **TypeORM** with **PostgreSQL**.

### Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Database**: PostgreSQL with TypeORM
- **Charts**: Recharts
- **Icons**: Lucide React
- **Validation**: Zod

---

## Commands

### Development
```bash
# Start the development server
npm run dev

# Run the database (requires Docker or local Postgres)
# Ensure .env is configured with DB credentials
```

### Build & Production
```bash
# Build the application
npm run build

# Start production server
npm run start
```

### Linting
```bash
# Run ESLint
npm run lint

# Run lint with auto-fix
npm run lint -- --fix
```

### Testing
> **Note**: No test suite is currently configured. If you add tests (e.g., Vitest, Jest), the typical commands would be:
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run a specific test file
npm test -- <test-file-name>
```

---

## Code Style Guidelines

### General
- Use **TypeScript** for all new code. Avoid `any`.
- Use functional components and hooks.
- Use **ESLint** and **Prettier** (if configured).

### Imports
- Use the `@` alias for absolute imports from `src/`.
  - Correct: `import { Button } from "@/components/ui/button"`
  - Avoid: `import { Button } from "../../components/ui/button"`
- Order imports:
  1. External libraries (React, Next, etc.)
  2. Internal components/hooks (`@/...`)
  3. Relative imports (`./...` or `../...`)
- Use named exports where possible.

### Naming Conventions
- **Components**: PascalCase (e.g., `DashboardLayout`, `TransactionBarChart`)
- **Files**: kebab-case for utilities (e.g., `utils.ts`, `data-source.ts`), PascalCase for components.
- **Variables**: camelCase.
- **Database Entities**: PascalCase (e.g., `Transaction`, `Product`).

### Types & Interfaces
- Define explicit return types for functions where helpful.
- Use **Zod** for runtime validation of external data (API responses, form inputs).
- Use **TypeORM** entities in `src/lib/db/entities` to define database schemas.

### Tailwind CSS
- Use `cn()` utility (`import { cn } from "@/lib/utils"`) to merge class names.
- Follow shadcn/ui patterns for component variants (using `cva`).
- Use design tokens defined in `src/lib/design-tokens.ts` where applicable.

### Database & Backend
- Access the database via the `AppDataSource` in `src/lib/db`.
- Initialize dependencies async (like DB) in Server Components or API routes as needed.
- Use **Zod** to validate data before inserting into the database.

### Error Handling
- Use `try/catch` blocks for async operations (especially DB calls).
- Log errors to the console with descriptive messages.
- Handle errors gracefully in UI (show user-friendly messages).

---

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home (redirects to dashboard)
│   ├── dashboard/       # Dashboard pages
│   └── ...
├── components/          # React components
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Layout components (Sidebar, Header)
│   └── dashboard/       # Dashboard-specific charts/widgets
├── lib/                 # Libraries and utilities
│   ├── db/              # TypeORM setup, entities, datasource
│   ├── utils.ts         # cn(), helpers
│   └── design-tokens.ts
└── public/              # Static assets
```

---

## Database Setup

1. Ensure **PostgreSQL** is running.
2. Configure the `.env` file with the following variables:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=currio_db
   ```
3. The app uses `synchronize: true` in development, so tables will be created automatically.

---

## Notes for Agents

- **Do not commit `.env` files.**
- Be careful with destructive database operations; `synchronize: true` can cause data loss in production.
- When adding new dependencies, ensure they are compatible with Next.js 15 and React 19.
