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
- **Language**: TypeScript (not JavaScript)
- **Styling**: Tailwind CSS v4 — use Tailwind classes, no separate CSS files unless absolutely necessary
- **Database/Auth**: Supabase (PostgreSQL under the hood)
- **Package manager**: npm

---

## Project Structure

All code lives in `src/`.

```
src/
├── app/           → URL routes. Every folder = a page (page.tsx)
├── components/    → Reusable UI (ui/, layout/, forms/, dashboard/)
├── lib/           → Supabase clients, utils, constants, validators
├── hooks/         → Custom React hooks (useAuth, useRooms, etc.)
├── context/       → React Context providers (AuthContext)
├── services/      → All Supabase data functions (CRUD operations)
├── styles/        → Extra CSS if needed
└── middleware.ts  → Route protection / auth guard
```

---

## Fonts

This project uses **Google Fonts via Next.js built-in font optimization**.

Fonts are imported using `next/font/google` in `layout.tsx`, so **no font files are stored in `/public`**.

Only the font weights used in the design should be included to keep performance optimal. 

Example usage:

```tsx
import { Poppins, Sora } from "next/font/google";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ['500', '600'], // medium, semibold
});

export default function RootLayout({ children, }: { children: React.ReactNode;}) {
  return (
    <html lang="en" className={`${poppins.variable} ${sora.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}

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

- Pages → `page.tsx` (lowercase, always this exact name)
- Layouts → `layout.tsx` (lowercase, always this exact name)
- Components → `PascalCase.tsx` (e.g. `RoomCard.tsx`, `Button.tsx`)
- Hooks → `camelCase.ts` starting with `use` (e.g. `useRooms.ts`)
- Services → `camelCase.ts` ending with `Service` (e.g. `roomService.ts`)
- Context → `PascalCase.tsx` ending with `Context` (e.g. `AuthContext.tsx`)

Notes:
.tsx - (1) TypeScript + JSX; (2) Pages, Layouts, Components files render UI; (3) return (...) contains JSX; (4) Context usually wraps children with a provider .Provider

.ts - (1) TypeScript logic, does not return JSX; (2) Hooks are usually a logic-only functions; (3) Services are data / API logic

src
 ├ app
 │   ├ page.tsx        ← UI
 │   ├ layout.tsx      ← UI
 │
 ├ components
 │   ├ Navbar.tsx      ← UI
 │   ├ RoomCard.tsx    ← UI
 │
 ├ hooks
 │   ├ useRooms.ts     ← logic
 │
 ├ services
 │   ├ roomService.ts  ← logic

### 2. Where Code Goes

| What you are building | Where it goes |
|---|---|
| A new page/route | `src/app/[route]/page.tsx` |
| A reusable component | `src/components/ui/` or the appropriate subfolder |
| A form component | `src/components/forms/` |
| Functions to fetch/save data | `src/services/[feature]Service.ts` |
| A custom hook | `src/hooks/use[Feature].ts` |
| Supabase config | `src/lib/supabase/client.ts` (browser) or `server.ts` (server) |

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

Never call Supabase directly inside a page or component. All database queries go through `src/services/`.

```js
// In src/services/roomService.js — this is where Supabase is called
import { supabase } from "@/lib/supabase/client";

export async function getRooms() {
  const { data, error } = await supabase.from("rooms").select("*");
  return { data, error };
}

// In a component — use the service function, not supabase directly
import { getRooms } from "@/services/roomService";
```

### 5. Client vs Server Components

- If a component uses `useState`, `useEffect`, `onClick`, or any interactivity → add `"use client"` as the very first line.
- If it just displays data with no interactivity → leave it as a Server Component (no label needed).

### 6. Styling

- Use **Tailwind CSS classes** exclusively.
- Do not write inline `style={{}}` unless the value comes from a dynamic JS variable.

### 7. One Component Per File

Every component is its own file. The filename and the function name must match.

---

## Current Pages / Routes

| URL | File |
|---|---|
| `/` | `src/app/page.tsx` |
| `/login` | `src/app/login/page.tsx` |
| `/dashboard` | `src/app/dashboard/page.tsx` |
| `/dashboard/accommodations` | `src/app/dashboard/accommodations/page.tsx` |
| `/dashboard/accommodations/[id]` | `src/app/dashboard/accommodations/[id]/page.tsx` |
| `/dashboard/rooms` | `src/app/dashboard/rooms/page.tsx` |
| `/dashboard/rooms/[id]` | `src/app/dashboard/rooms/[id]/page.tsx` |
| `/dashboard/applications` | `src/app/dashboard/applications/page.tsx` |
| `/dashboard/applications/new` | `src/app/dashboard/applications/new/page.tsx` |
| `/dashboard/applications/[id]` | `src/app/dashboard/applications/[id]/page.tsx` |
| `/dashboard/users` | `src/app/dashboard/users/page.tsx` |
| `/dashboard/users/[id]` | `src/app/dashboard/users/[id]/page.tsx` |
| `/dashboard/billing` | `src/app/dashboard/billing/page.tsx` |
| `/dashboard/billing/[id]` | `src/app/dashboard/billing/[id]/page.tsx` |
| `/dashboard/reports` | `src/app/dashboard/reports/page.tsx` |
| `/dashboard/settings` | `src/app/dashboard/settings/page.tsx` |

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