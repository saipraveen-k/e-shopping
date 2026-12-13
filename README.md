# HomeHub — Property Listings

![Demo](docs/demo.gif)

A property marketplace where people browse featured homes and search by location or property type. Signing in is required before listing a property.

## Features

- **Featured properties:** villas, apartments and family homes with price, location and key details
- **Search:** filter listings by location or property type
- **Accounts:** sign up and sign in with Supabase Auth
- **Responsive UI:** shadcn/ui components and Tailwind CSS

## Tech stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query
- **Backend:** Supabase (PostgreSQL + Auth). The `properties` table is defined in [`supabase/migrations`](supabase/migrations).

## Getting started

```bash
npm install
npm run dev          # http://localhost:8080
```

To point it at your own Supabase project, run the SQL in `supabase/migrations` and set:

```env
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |
