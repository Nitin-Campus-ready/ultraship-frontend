# 🎨 Employee Directory Frontend (Next.js 15 + shadcn UI)

Frontend for the **Employee Directory Full-Stack Assignment**, built using **Next.js 15**, **shadcn/ui**, **Tailwind CSS**, **Apollo Client**, and **Framer Motion**.

This application demonstrates modern UI/UX principles, responsive layouts, animations, and integration with a GraphQL backend.

---

## 🚀 Features Implemented

### 🧭 Navigation

- Modern sidebar built using **shadcn UI**
- Mobile sidebar using `Sheet` component
- Accordion-based nested menus
- Animated with **Framer Motion**

### 🧱 Views

- **Grid (table) view**

  - Sortable columns (server-side)
  - Responsive horizontal scrolling
  - Actions column (edit / flag / delete popup)

- **Tile (card) view**

  - Shadcn `Card` components
  - Clean and aesthetic UI
  - Hover animations using Framer Motion
  - Quick actions menu integrated inside each card

- **Employee Detail Modal**
  - Animated popup (Framer Motion + shadcn `Dialog`)
  - Displays full employee details
  - Easy navigation back to tile view

### 🎛 Actions (Simulated)

Each employee supports actions:

- Edit
- Flag
- Delete

These are implemented with:

- `DropdownMenu`
- `Dialog` confirmation windows
- Fake async loading ("Work in progress") with spinner feedback

(Backend does not implement delete/flag for test purposes.)

### 💬 State & API Layer

- Apollo Client for GraphQL queries
- All list views use server-side:
  - Pagination
  - Sorting
  - Filtering (optional)

---

## 🛠 Tech Stack

- **Next.js 15 (App Router)**
- **React 19**
- **shadcn/ui**
- **Tailwind CSS**
- **Apollo Client**
- **Framer Motion**
- **TypeScript**

## 🔧 Setup

1.) Clone Repo:

```bash
git clone  git@github.com:Nitin-Campus-ready/ultraship-frontend.git

cd ultraship-frontend
```

2.) Install dependencies:

```bash
npm install
```

3.) Setup Env:

Create a file called **`.env.local`** in your frontend root:

```bash
NEXT_PUBLIC_BACKEND_URL="http://localhost:4000/graphql"
```

4.) Start server in dev mode:

```bash
npm run dev
```
