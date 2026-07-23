# Option B — Vertical Slice (complete)

Delivered:

- Remote MongoDB + MinIO (no local Docker required)
- Mongoose models: User, Doctor, Service, Appointment, Blog, Media, Contact, AuditLog
- JWT access + refresh cookies, RBAC (admin/doctor/editor/receptionist)
- REST APIs under `/api/v1/*`
- Admin console at `/admin` with CRUD for core entities + MinIO media library
- Public booking/contact persist to Mongo when available
- Public pages read from DB with seed fallback
- `npm run seed` bootstraps admin + content
