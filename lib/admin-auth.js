import { createHmac, timingSafeEqual } from "crypto";
import { Op } from "sequelize";
import { AdminUser, ensureDatabase } from "@/models";
import { hashPassword, verifyPassword } from "@/lib/password";

const SECRET = process.env.ADMIN_SESSION_SECRET || "cantt-icon-admin-session";

export { hashPassword, verifyPassword };

function serializeAdmin(user) {
  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function authenticateAdmin(email, password) {
  await ensureDatabase();
  const normalized = String(email || "").trim().toLowerCase();
  const user = await AdminUser.findOne({
    where: { email: normalized, isActive: true },
  });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return null;
  }
  return serializeAdmin(user);
}

export async function getAdminProfile(id) {
  await ensureDatabase();
  const user = await AdminUser.findByPk(Number(id), {
    attributes: ["id", "name", "email", "role", "createdAt"],
  });
  if (!user) return null;
  return {
    ...serializeAdmin(user),
    createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : undefined,
  };
}

export async function updateAdminProfile(id, { name, email }) {
  await ensureDatabase();
  const user = await AdminUser.findByPk(Number(id));
  if (!user) return { error: "Admin user not found.", status: 404 };

  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanName || !cleanEmail) {
    return { error: "Name and email are required.", status: 400 };
  }

  const existing = await AdminUser.findOne({
    where: { email: cleanEmail, id: { [Op.ne]: user.id } },
  });
  if (existing) {
    return { error: "That email address is already in use.", status: 409 };
  }

  await user.update({ name: cleanName, email: cleanEmail });
  return { user: serializeAdmin(user) };
}

export async function changeAdminPassword(id, { currentPassword, newPassword }) {
  await ensureDatabase();
  const user = await AdminUser.findByPk(Number(id));
  if (!user) return { error: "Admin user not found.", status: 404 };

  if (!verifyPassword(currentPassword, user.passwordHash)) {
    return { error: "Current password is incorrect.", status: 400 };
  }
  if (!newPassword || String(newPassword).length < 6) {
    return { error: "New password must be at least 6 characters.", status: 400 };
  }

  await user.update({ passwordHash: hashPassword(newPassword) });
  return { ok: true };
}

export async function createAdminUser({ name = "Cantt Icon Admin", email, password, role = "admin" }) {
  await ensureDatabase();
  const normalized = String(email || "").trim().toLowerCase();
  const [user] = await AdminUser.upsert({
    name,
    email: normalized,
    passwordHash: hashPassword(password),
    role,
    isActive: true,
  });
  return user;
}

function signPayload(encoded) {
  return createHmac("sha256", SECRET).update(encoded).digest("base64url");
}

export function sessionToken(user) {
  const payload = Buffer.from(
    JSON.stringify({
      id: user.id,
      name: user.name || "Admin",
      email: user.email,
      role: user.role || "admin",
      iat: Date.now(),
    }),
  ).toString("base64url");
  return `${payload}.${signPayload(payload)}`;
}

export function parseSession(value) {
  if (!value || !value.includes(".")) return null;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;
  const expected = signPayload(payload);
  if (signature.length !== expected.length) return null;
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return parsed?.email ? parsed : null;
  } catch {
    return null;
  }
}

export function isValidSession(value) {
  return Boolean(parseSession(value));
}
