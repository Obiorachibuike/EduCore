import { z } from "zod";

const optionalUrl = z.string().url().optional().or(z.literal(""));
const optionalString = z.string().optional();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required").optional(),
  DATABASE_DIRECT_URL: optionalUrl,
  AUTH_SECRET: z.string().min(32).optional(),
  BETTER_AUTH_URL: optionalUrl,
  APP_ENCRYPTION_KEY: z.string().min(32).optional(),
  REDIS_URL: optionalString,
  CLOUDINARY_CLOUD_NAME: optionalString,
  CLOUDINARY_API_KEY: optionalString,
  CLOUDINARY_API_SECRET: optionalString,
  PAYSTACK_SECRET_KEY: optionalString,
  PAYSTACK_PUBLIC_KEY: optionalString,
  FLUTTERWAVE_SECRET_KEY: optionalString,
  FLUTTERWAVE_PUBLIC_KEY: optionalString,
  WHATSAPP_ACCESS_TOKEN: optionalString,
  WHATSAPP_PHONE_NUMBER_ID: optionalString,
  WHATSAPP_VERIFY_TOKEN: optionalString,
  EMAIL_PROVIDER_API_KEY: optionalString,
  AI_PROVIDER: optionalString,
  OPENAI_API_KEY: optionalString,
});

export type Env = z.infer<typeof envSchema>;

function formatIssues(issues: z.ZodIssue[]): string {
  return issues
    .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
}

export function validateEnv(): { valid: boolean; errors: string[] } {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    return { valid: false, errors: [formatIssues(parsed.error.issues)] };
  }

  const errors: string[] = [];
  const env = parsed.data;

  if (!env.DATABASE_URL) {
    errors.push("DATABASE_URL is required for database connectivity.");
  }

  if (env.NODE_ENV === "production") {
    if (!env.AUTH_SECRET) errors.push("AUTH_SECRET is required in production.");
    if (!env.APP_ENCRYPTION_KEY) errors.push("APP_ENCRYPTION_KEY is required in production.");
    if (!env.NEXT_PUBLIC_APP_URL) errors.push("NEXT_PUBLIC_APP_URL is required in production.");
  }

  if (env.DATABASE_URL && !/^postgres(ql)?:\/\//i.test(env.DATABASE_URL)) {
    errors.push("DATABASE_URL must be a valid PostgreSQL connection URL.");
  }

  if (env.BETTER_AUTH_URL && !env.NEXT_PUBLIC_APP_URL) {
    errors.push("NEXT_PUBLIC_APP_URL should be set when BETTER_AUTH_URL is configured.");
  }

  return { valid: errors.length === 0, errors };
}

export function getEnv(): Env {
  return envSchema.parse(process.env);
}

export function validateEnvOrThrow(): Env {
  const { valid, errors } = validateEnv();
  if (!valid) {
    const message = `Environment validation failed:\n${errors.join("\n")}`;
    throw new Error(message);
  }
  return getEnv();
}
