import { describe, it, expect } from "vitest";
import { AppError, handleApiError } from "../lib/errors";

describe("Error handling", () => {
  it("returns structured AppError responses", async () => {
    const err = new AppError("Tenant access denied.", 403, "TENANT_ACCESS_DENIED");
    const res = handleApiError(err);
    expect(res.status).toBe(403);
    const body = await res.json();
    expect(body.error.code).toBe("TENANT_ACCESS_DENIED");
    expect(body.error.message).toBe("Tenant access denied.");
  });

  it("sanitizes unexpected errors", async () => {
    const err = new Error("SELECT * FROM users WHERE password = 'secret'");
    const res = handleApiError(err);
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body.error.message).not.toContain("SELECT");
    expect(body.error.code).toBe("INTERNAL_ERROR");
  });
});
