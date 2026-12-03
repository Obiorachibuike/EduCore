# EduCore — Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NODE_ENV` | Yes | `development`, `test`, or `production` |
| `NEXT_PUBLIC_APP_URL` | Yes (prod) | Public URL of the application |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Better Auth secret key (min 32 chars) |
| `APP_ENCRYPTION_KEY` | Yes | AES-256 encryption key (min 32 chars) |
| `BETTER_AUTH_URL` | No | Auth server URL (defaults to app URL) |
| `DATABASE_DIRECT_URL` | No | Direct database connection (non-pooled) |
| `REDIS_URL` | No | Redis connection for caching |
| `CLOUDINARY_*` | No | File storage credentials |
| `PAYSTACK_*` | No | Payment gateway credentials |
| `FLUTTERWAVE_*` | No | Payment gateway credentials |
| `WHATSAPP_*` | No | WhatsApp Cloud API credentials |
| `EMAIL_PROVIDER_API_KEY` | No | Email service API key |
| `OPENAI_API_KEY` | No | AI provider API key |
