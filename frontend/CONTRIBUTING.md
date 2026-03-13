# Contributing to NestUP

## Before You Push

All developers must verify their code passes **lint** and **build** checks locally before pushing. The CI pipeline enforces these on every push and will block merging into `main` if they fail.

---

## Required Checks

### 1. Lint

```bash
cd frontend
npm run lint
```

Runs ESLint across the codebase. Fix all errors before pushing — warnings are acceptable but errors will fail CI.

### 2. Build

```bash
cd frontend
npm run build
```

Runs a full Next.js production build. This catches broken imports, missing environment variables, and type errors that ESLint won't catch.

> **Note:** The build requires environment variables to be set. Make sure your `frontend/.env.local` file exists with the correct values (see Environment Setup below).

---

## Environment Setup

Create a `frontend/.env.local` file with the following variables. Get these values from a team lead:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> `.env.local` is gitignored — never commit it.

---

## Pre-Push Checklist

Before pushing any branch, run through this checklist:

- [ ] `npm run lint` passes with no errors
- [ ] `npm run build` completes successfully
- [ ] `.env.local` is not committed
- [ ] No `console.log` statements left in production code

---

## Branch & PR Workflow

1. Always branch off `main`
2. Run lint and build locally before opening a PR
3. CI checks run automatically on every push — check the **Actions** tab on GitHub to monitor status
4. All CI checks must pass before a PR can be merged into `main`

---

## Quick Reference

| Command | What it does |
|---|---|
| `npm run lint` | Checks code for ESLint errors |
| `npm run build` | Runs full Next.js production build |
| `npm run dev` | Starts local development server |
