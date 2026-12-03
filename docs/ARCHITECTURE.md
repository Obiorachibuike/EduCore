# EduCore Architecture

## Overview
EduCore is a multi-tenant education management SaaS built with:
- **Framework**: Next.js 14 App Router
- **Database**: PostgreSQL with Drizzle ORM
- **Auth**: Better Auth with custom RBAC
- **Styling**: Tailwind CSS + shadcn/ui
- **Payments**: Paystack + Flutterwave
- **Testing**: Vitest + Playwright

## Multi-Tenancy
- Every tenant-owned record has an `institutionId`
- Tenant context passed via `x-institution-id` header
- Row-level isolation enforced at database level
- Unique constraints scoped per institution

## Security
- Passwords hashed with scrypt
- Session-based authentication
- Role-based access control (RBAC)
- Webhook signature verification
- Environment variable validation

## Directory Structure
```
app/          # Next.js App Router pages
components/   # React components (UI + layout)
lib/          # Core libraries (db, auth, utils)
tests/        # Vitest tests
drizzle/      # Database migrations
```
