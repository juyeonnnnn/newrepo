# NestUP — Frontend

The frontend for the University Student Accommodation Tracker, built with **Next.js** (App Router), **Supabase**, and **Tailwind CSS**.

---

## 📋 Table of Contents

- [About](#about)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [File & Naming Conventions](#file--naming-conventions)
- [Git & Branch Rules](#git--branch-rules)
- [Styling with Tailwind CSS](#styling-with-tailwind-css)
- [Next.js Concepts for React Devs](#nextjs-concepts-for-react-devs)
- [User Roles](#user-roles)

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher — [Download here](https://nodejs.org/)
- A **Supabase** account — [Sign up free](https://supabase.com/)
- **Git** installed

### Steps

```bash
# 1. Enter the frontend directory
cd frontend

# 2. Install all dependencies
npm install

# 3. Create your local environment file (see below)
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file inside `frontend/`. **Never commit this file.**

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Find these values in your Supabase project under **Settings → API**.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16+ | Frontend framework with App Router |
| [React](https://react.dev/) | 19+ | UI component library |
| [Tailwind CSS](https://tailwindcss.com/) | 4+ | Utility-first CSS framework |
| [Supabase](https://supabase.com/) | latest | Auth + PostgreSQL database client |

---

## Folder Structure

The project lives in the `frontend/` folder.

```
frontend/
├── .env.local              # Secrets (NEVER git commit)
├── tailwind.config.mjs     # Tailwind configuration (v4 might use globals.css)
├── src/
│   ├── app/                # URL Routes (page.js files)
│   ├── components/         # Reusable UI components
│   ├── lib/                # Supabase, utilities, validators
│   ├── hooks/              # Custom React hooks (useAuth, useRooms)
│   ├── context/            # React Context (AuthContext)
│   ├── services/           # Data services (interaction with Supabase)
│   └── styles/             # Global CSS and custom styles
└── docs/                   # Documentation
```

### Routing (`src/app/`)

Next.js uses folder-based routing:

- `src/app/dashboard/rooms/[id]/page.js` handles `/dashboard/rooms/123`
- `layout.js` files are shared shells that don't re-render on navigation.

---

## Styling with Tailwind

We use **Tailwind CSS** for all styling. Instead of writing separate CSS files, you use class names directly on your elements.

### Example

```jsx
// src/components/ui/Button.jsx
export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-200"
    >
      {children}
    </button>
  );
}
```

### Where is the CSS?

Most styles come from Tailwind's utilities. Global settings (like custom colors or fonts) are configured in `src/app/globals.css`.

---

## Next.js Concepts for React Devs

- **No Router needed**: Routes are created by folders in `src/app/`.
- **Server Components**: By default, components in the `app` folder are Server Components. They cannot use `useState` or `useEffect`.
- **Client Components**: Add `"use client"` at the top of a file to use React hooks and event handlers.
- **Data Fetching**: Use functions in `src/services/` to fetch data from Supabase.

---

## User Roles

- **Student**: View accommodations, apply, see billing.
- **Dormitude Manager**: Review applications, assign rooms.
- **Housing Admin**: Manage all records, final approvals, reports.

---

## Getting Started

1. `cd frontend`
2. `npm install`
3. Create `.env.local` with Supabase keys.
4. `npm run dev`

Open [http://localhost:3000](http://localhost:3000) for the local development server.
