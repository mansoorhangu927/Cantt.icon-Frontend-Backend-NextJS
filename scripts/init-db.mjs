import fs from "fs";
import path from "path";
import mysql from "mysql2/promise";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadEnvLocal();

  const host = process.env.MYSQL_HOST || "127.0.0.1";
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = process.env.MYSQL_USER || "root";
  const password = process.env.MYSQL_PASSWORD || "";
  const database = process.env.MYSQL_DATABASE || "cantt_icon";

  const conn = await mysql.createConnection({ host, port, user, password });
  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${database.replace(/`/g, "")}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
  } finally {
    await conn.end();
  }

  const { sequelize, AdminUser } = await import("../models/index.js");
  const { hashPassword } = await import("../lib/password.js");

  await sequelize.authenticate();
  await sequelize.sync();

  const adminName = process.env.ADMIN_NAME || "Cantt Icon Admin";
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@cantticon.com").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";

  await AdminUser.upsert({
    name: adminName,
    email: adminEmail,
    passwordHash: hashPassword(adminPassword),
    role: "admin",
    isActive: true,
  });

  await sequelize.close();
  console.log(`Sequelize synced "${database}" and ensured admin user "${adminEmail}".`);
}

main().catch((error) => {
  console.error("Database initialization failed:", error.message);
  process.exit(1);
});
