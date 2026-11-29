import "server-only";
import { createHash, randomBytes } from "crypto";

// Access tokens: 32 random bytes (256 bits), URL-safe. Only the SHA-256 hash is
// ever stored (in the signup sheet). The raw token exists only in the emailed
// link.

export function generateToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// 32 bytes encode to 43 base64url characters; allow some slack.
export function looksLikeToken(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{32,128}$/.test(value);
}
