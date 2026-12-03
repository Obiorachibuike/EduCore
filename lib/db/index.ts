import { sql, SQL } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getEnv } from "@/lib/env";

let client: postgres.Sql | null = null;

export function getDb() {
  if (!client) {
    const env = getEnv();
    if (!env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not configured.");
    }
    client = postgres(env.DATABASE_URL, {
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10,
      ssl: env.NODE_ENV === "production" ? "require" : undefined,
    });
  }
  return drizzle(client);
}

export function getDbClient() {
  return getDb();
}

export async function closeDb() {
  if (client) {
    await client.end();
    client = null;
  }
}

export function tenantFilter(institutionId: string | null, column: SQL) {
  if (!institutionId) {
    throw new Error("Tenant context required.");
  }
  return sql`${column} = ${institutionId}`;
}
