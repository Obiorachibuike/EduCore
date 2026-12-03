import { describe, it, expect } from "vitest";
import { getPermissions, hasPermission } from "../lib/auth/rbac";

describe("RBAC permissions", () => {
  it("grants super_admin all permissions", () => {
    const perms = getPermissions("super_admin");
    expect(perms).toContain("manage:institutions");
    expect(perms).toContain("manage:finance");
    expect(perms).toContain("manage:payroll");
  });

  it("restricts students and parents from management permissions", () => {
    expect(getPermissions("student")).toHaveLength(0);
    expect(getPermissions("parent")).toHaveLength(0);
    expect(hasPermission("student", "manage:students")).toBe(false);
  });

  it("scopes teacher permissions to academic activities", () => {
    expect(hasPermission("teacher", "manage:attendance")).toBe(true);
    expect(hasPermission("teacher", "manage:results")).toBe(true);
    expect(hasPermission("teacher", "manage:finance")).toBe(false);
    expect(hasPermission("teacher", "manage:payroll")).toBe(false);
  });

  it("separates finance and payroll control", () => {
    expect(hasPermission("accountant", "manage:finance")).toBe(true);
    expect(hasPermission("librarian", "manage:finance")).toBe(false);
    expect(hasPermission("hr", "manage:payroll")).toBe(true);
  });
});
