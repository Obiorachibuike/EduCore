import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { validateEnv } from "../lib/env";

describe("Environment validation", () => {
  const original = { ...process.env };

  beforeEach(() => {
    process.env = { ...original };
  });

  afterEach(() => {
    process.env = original;
  });

  it("flags missing DATABASE_URL", () => {
    delete process.env.DATABASE_URL;
    const { valid, errors } = validateEnv();
    expect(valid).toBe(false);
    expect(errors.join(" ")).toContain("DATABASE_URL");
  });

  it("rejects invalid database URLs", () => {
    process.env.DATABASE_URL = "not-a-database-url";
    const { valid, errors } = validateEnv();
    expect(valid).toBe(false);
    expect(errors.join(" ")).toContain("PostgreSQL");
  });

  it("requires secrets in production", () => {
    process.env = { ...original, NODE_ENV: "production", DATABASE_URL: "postgresql://user:pass@host:5432/db" };
    delete process.env.AUTH_SECRET;
    delete process.env.APP_ENCRYPTION_KEY;
    delete process.env.NEXT_PUBLIC_APP_URL;
    const { valid, errors } = validateEnv();
    expect(valid).toBe(false);
    expect(errors.join(" ")).toContain("AUTH_SECRET");
    expect(errors.join(" ")).toContain("APP_ENCRYPTION_KEY");
  });

  it("passes with valid configuration", () => {
    process.env.DATABASE_URL = "postgresql://user:pass@host:5432/db";
    const { valid } = validateEnv();
    expect(valid).toBe(true);
  });
});
