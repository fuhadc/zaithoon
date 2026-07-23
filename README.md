# Zaytoon Dental & Orthodontic Center

Luxury public website + admin CMS vertical slice (Option B).

## Stack

**Public:** Next.js App Router · React 19 · Tailwind · Framer Motion · next-intl (EN/AR)

**Backend:** MongoDB (Mongoose) · JWT access/refresh · RBAC · MinIO · REST `/api/v1/*` · Server Actions

## Quick start

```bash
# 1. Env
cp .env.example .env.local
# Fill MONGODB_URI + MinIO credentials for your remote services

# 2. Seed admin + content
npm run seed

# 3. Dev server
npm run dev
```

- Site: http://localhost:3000/en  
- Admin: http://localhost:3000/admin/login  

Infrastructure runs on a remote droplet (MongoDB + MinIO). No local Docker required.

### Default admin (after seed)

- Email: `admin@zaytoondental.com`
- Password: set via `SEED_ADMIN_PASSWORD` in `.env.local`

## Admin features

| Area | Capabilities |
|------|----------------|
| Dashboard | Counts + recent appointments |
| Appointments | List, confirm / cancel / complete |
| Doctors | CRUD |
| Services | CRUD |
| Blog | Create, publish, draft, delete |
| Media | MinIO upload / delete / folders |
| Users | Create users with roles (admin only) |

### Roles

`admin` · `doctor` · `editor` · `receptionist` — see `src/lib/auth/rbac.ts`.

## API

| Endpoint | Notes |
|----------|--------|
| `POST/PUT/DELETE /api/v1/auth` | Login / refresh / logout (httpOnly cookies) |
| `/api/v1/appointments` | Public create; admin list/update |
| `/api/v1/doctors` | `?public=1` for site; auth for manage |
| `/api/v1/services` | same |
| `/api/v1/blogs` | same |
| `/api/v1/media` | multipart upload to MinIO |
| `/api/v1/analytics` | Dashboard totals |
| `/api/v1/users` | Admin-only |
| `/api/v1/contacts` | Inbox |

Public site content prefers MongoDB and falls back to seed data if DB is offline (`src/lib/content/db.ts`).

## Deploy (Vercel)

Set the same env vars from `.env.example` in the Vercel project (Production + Preview). Point `NEXT_PUBLIC_SITE_URL` at your Vercel domain.

## Design

See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Still later (Phase C)

Page builder · full analytics charts · Google Calendar/SMS live · Swagger · 2FA · revision history.
