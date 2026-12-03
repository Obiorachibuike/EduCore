# EduCore

**One Platform. Every Institution. Complete Educational Management.**

EduCore is a multi-tenant education management SaaS for primary schools, secondary schools, universities, colleges, polytechnics, vocational institutions and training centres.

## Stack

- **Framework:** Next.js 14 (App Router), TypeScript strict mode
- **Database:** PostgreSQL + Drizzle ORM
- **Auth:** Better Auth + custom permission-based RBAC
- **UI:** Tailwind CSS, Radix primitives, `next-themes` (light/dark/system)
- **Validation:** Zod + React Hook Form
- **Payments:** Paystack, Flutterwave (signature-verified webhooks, idempotency records)
- **Testing:** Vitest, Playwright
- **Hosting:** Vercel

## Getting started

```bash
npm install --legacy-peer-deps
cp .env.example .env.local   # fill in values — see docs/ENVIRONMENT.md
npm run dev
```

## Quality gates

```bash
npm run typecheck   # TypeScript strict
npm run lint        # ESLint
npm run test        # Vitest unit tests
npm run build       # Production build
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — system design, multi-tenancy, security
- [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md) — environment variable reference

## Security

- Tenant isolation enforced at the query layer (`x-institution-id` verified against memberships — never trusted from the client)
- Role-based permissions enforced server-side (`lib/auth/rbac.ts`, `lib/context.ts`)
- Webhook signature verification (Paystack HMAC-SHA512, Flutterwave verif-hash)
- Scrypt password hashing, AES-256-GCM field encryption helpers
- Centralized error handling — no raw SQL or stack traces returned to clients
