import { describe, it, expect } from "vitest";
import { hashPassword, verifyPassword, encrypt, decrypt, generateToken } from "../lib/auth/crypto";

describe("Crypto", () => {
  it("hashes and verifies passwords", () => {
    const hash = hashPassword("SecurePass123!");
    expect(verifyPassword("SecurePass123!", hash)).toBe(true);
    expect(verifyPassword("WrongPass123!", hash)).toBe(false);
  });

  it("encrypts and decrypts data", () => {
    process.env.APP_ENCRYPTION_KEY = "test-key-32-characters-long-enough";
    const encrypted = encrypt("sensitive data");
    expect(decrypt(encrypted)).toBe("sensitive data");
  });

  it("generates unique tokens", () => {
    const t1 = generateToken();
    const t2 = generateToken();
    expect(t1).not.toBe(t2);
    expect(t1.length).toBeGreaterThan(40);
  });
});
