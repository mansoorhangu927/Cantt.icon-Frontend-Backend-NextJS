import { sequelize } from "../lib/sequelize.js";
import { hashPassword } from "../lib/password.js";
import AdminUser from "./AdminUser.js";
import Enquiry from "./Enquiry.js";
import SiteVisit from "./SiteVisit.js";

const globalForInit = globalThis;

export async function ensureDatabase() {
  if (globalForInit.__canttSequelizeReady) {
    return globalForInit.__canttSequelizeReady;
  }

  const init = (async () => {
    await sequelize.authenticate();
    await sequelize.sync();

    const adminCount = await AdminUser.count();
    if (adminCount === 0) {
      const email = (process.env.ADMIN_EMAIL || "admin@cantticon.com").trim().toLowerCase();
      const password = process.env.ADMIN_PASSWORD || "Admin@123";
      const name = process.env.ADMIN_NAME || "Cantt Icon Admin";

      await AdminUser.create({
        name,
        email,
        passwordHash: hashPassword(password),
        role: "admin",
        isActive: true,
      });
    }
  })().catch((error) => {
    globalForInit.__canttSequelizeReady = null;
    throw error;
  });

  globalForInit.__canttSequelizeReady = init;
  return init;
}

export { sequelize, AdminUser, Enquiry, SiteVisit };
