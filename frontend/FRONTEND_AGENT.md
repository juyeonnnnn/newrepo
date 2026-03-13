# NestUP — Frontend AI Agent Protocol

This file is the **context document** to paste at the start of any AI-assisted coding session (Gemini, ChatGPT, Cursor, etc.). It tells the agent exactly how this frontend project is structured and what rules to follow.

---

## What This Project Is

NestUP is a **University Student Accommodation Tracker** for UPLB.
This project is the **Frontend only**.

- Students apply for dormitory housing through the platform.
- Dormitory Managers review and approve applications.
- Housing Admins have full control over all records and reports.

---

## Tech Stack

- **Framework**: Next.js 16+ with App Router (`src/app/`)
- **Language**: TypeScript (`.ts` and `.tsx` files)
- **Styling**: Tailwind CSS v4 — use Tailwind classes, no separate CSS files unless absolutely necessary
- **Database/Auth**: Supabase (PostgreSQL under the hood)
- **Package manager**: npm

---

## Project Structure

All code lives in `src/`.

```
src/
├── app/           → URL routes. Every folder = a page (page.js)
├── components/    → Reusable UI (ui/, layout/, forms/, dashboard/)
├── lib/           → Supabase clients, utils, constants, validators
├── hooks/         → Custom React hooks (useAuth, useRooms, etc.)
├── context/       → React Context providers (AuthContext)
├── services/      → All Supabase data functions (CRUD operations)
├── styles/        → Extra CSS if needed
└── middleware.js  → Route protection / auth guard
```

---

## MANDATORY: Check Before You Code 🚨

Before creating any new file or logic:
1. **Search for Existing Components**: Check `src/components/ui/`, `src/components/layout/`, etc. to see if a similar component already exists. **DO NOT duplicate components.**
2. **Check Hooks & Services**: Check `src/hooks/` and `src/services/` before creating a new data fetcher or hook. Build upon existing ones if possible.
3. **Validate Pattern**: Look at `src/app/` to see how other pages are structured (e.g., how they use layouts and services).

---

## Design Aesthetics & Consistency

- **Tailwind Only**: Use Tailwind CSS utility classes for ALL styling.
- **Consistency**: Maintain the same spacing, typography, and color schemes used in established pages. Check `src/app/globals.css` for theme variables.
- **Responsive**: All components must be mobile-friendly by default.
- **Interactive States**: Always include hover, active, and focus states for interactive elements.
- **Accessibility**: Use semantic HTML (e.g., `<button>`, `<nav>`, `<article>`) and include proper ARIA labels.

---

## Rules the Agent Must Follow

### 1. File Naming

- Pages → `page.js` (lowercase, always this exact name)
- Layouts → `layout.js` (lowercase, always this exact name)
- Components → `PascalCase.jsx` (e.g. `RoomCard.jsx`, `Button.jsx`)
- Hooks → `camelCase.js` starting with `use` (e.g. `useRooms.js`)
- Services → `camelCase.js` ending with `Service` (e.g. `roomService.js`)
- Context → `PascalCase.js` ending with `Context` (e.g. `AuthContext.js`)

### 2. Where Code Goes

| What you are building | Where it goes |
|---|---|
| A new page/route | `src/app/[route]/page.js` |
| A reusable component | `src/components/ui/` or the appropriate subfolder |
| A form component | `src/components/forms/` |
| Functions to fetch/save data | `src/services/[feature]Service.js` |
| A custom hook | `src/hooks/use[Feature].js` |
| Supabase config | `src/lib/supabase/client.js` (browser) or `server.js` (server) |

### 3. Imports

Always use the `@/` alias. Never use relative paths.

```js
// Correct
import Button from "@/components/ui/Button";
import { getRooms } from "@/services/roomService";

// Wrong
import Button from "../../components/ui/Button";
```

### 4. Supabase Calls

While direct Supabase calls are allowed for simple, single-use component logic, it is **highly recommended** to place database queries in `src/services/` for reusability and cleaner code.

```js
// Preferred: In src/services/roomService.js
import { supabase } from "@/lib/supabase/client";

export async function getRooms() {
  const { data, error } = await supabase.from("rooms").select("*");
  return { data, error };
}

// Usage in component
import { getRooms } from "@/services/roomService";
```

Direct calls should be limited to logic that is unique to a single component and unlikely to be reused.

### 5. Client vs Server Components

- If a component uses `useState`, `useEffect`, `onClick`, or any interactivity → add `"use client"` as the very first line.
- If it just displays data with no interactivity → leave it as a Server Component (no label needed).

### 6. Styling

- Use **Tailwind CSS classes** exclusively.
- Do not write inline `style={{}}` unless the value comes from a dynamic JS variable.

### 7. One Component Per File

Every component is its own file. The filename and the function name must match.

---

## Commit Message Standards

Standardized commit messages help keep our history readable. Use the format: `<type>: <description>`

| Type | When to use |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation changes |
| `style` | Formatting, CSS, UI polish (no logic change) |
| `refactor` | Code restructuring (no new feature/fix) |
| `chore` | Maintenance (updates, config, file moves) |

**Rules:**
- Use lowercase for the description.
- Use imperative mood ("add feat" not "added feat").
- No period at the end.

---

## Current Pages / Routes

| URL | File |
|---|---|
| `/` | `src/app/page.js` |
| `/login` | `src/app/login/page.js` |
| `/dashboard` | `src/app/dashboard/page.js` |
| `/dashboard/accommodations` | `src/app/dashboard/accommodations/page.js` |
| `/dashboard/accommodations/[id]` | `src/app/dashboard/accommodations/[id]/page.js` |
| `/dashboard/rooms` | `src/app/dashboard/rooms/page.js` |
| `/dashboard/rooms/[id]` | `src/app/dashboard/rooms/[id]/page.js` |
| `/dashboard/applications` | `src/app/dashboard/applications/page.js` |
| `/dashboard/applications/new` | `src/app/dashboard/applications/new/page.js` |
| `/dashboard/applications/[id]` | `src/app/dashboard/applications/[id]/page.js` |
| `/dashboard/users` | `src/app/dashboard/users/page.js` |
| `/dashboard/users/[id]` | `src/app/dashboard/users/[id]/page.js` |
| `/dashboard/billing` | `src/app/dashboard/billing/page.js` |
| `/dashboard/billing/[id]` | `src/app/dashboard/billing/[id]/page.js` |
| `/dashboard/reports` | `src/app/dashboard/reports/page.js` |
| `/dashboard/settings` | `src/app/dashboard/settings/page.js` |

---

## User Roles

| Role | Key Permissions |
|---|---|
| `student` | View accommodations, apply, view own billing |
| `manager` | View/approve applications, assign rooms, manage occupancy |
| `admin` | Full access — manage users, dorms, billing, reports |
| `guest` | View-only, limited access |

---

## What to Ask Before Generating Code

If the task is unclear, the agent **MUST** ask:
1. **Did I check for an existing component in `src/components/`?**
2. Which page or feature are you working on?
3. Is this a new component or editing an existing one?
4. Does this component need user interaction (forms, buttons)? (determines `"use client"`)
5. Does this fetch data from Supabase? (goes in `services/` first)
6. Does the design match the established UPLB NestUP theme?
