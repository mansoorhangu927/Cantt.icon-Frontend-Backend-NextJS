import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_EMAIL = "admin@gmail.com";
export const ADMIN_PASSWORD = "amdin";

const SECRET = "cantt-icon-admin-session";

export function sessionToken() {
  return createHmac("sha256", SECRET).update(ADMIN_EMAIL).digest("hex");
}

export function isValidSession(value) {
  const expected = sessionToken();
  if (!value || value.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}
