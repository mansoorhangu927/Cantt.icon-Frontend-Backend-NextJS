import { DataTypes } from "sequelize";
import { sequelize } from "../lib/sequelize.js";
import { hashPassword } from "../lib/password.js";
import AdminUser from "./AdminUser.js";
import Enquiry from "./Enquiry.js";
import SiteVisit from "./SiteVisit.js";
import BlogPost from "./BlogPost.js";
import { posts as seedPosts } from "../lib/posts.js";

const globalForInit = globalThis;

export async function ensureDatabase() {
  if (globalForInit.__canttSequelizeReady) {
    return globalForInit.__canttSequelizeReady;
  }

  const init = (async () => {
    await sequelize.authenticate();
    await sequelize.sync();

    const queryInterface = sequelize.getQueryInterface();
    const visitColumns = await queryInterface.describeTable("site_visits").catch(() => null);
    if (visitColumns && !visitColumns.environment) {
      await queryInterface.addColumn("site_visits", "environment", {
        type: DataTypes.STRING(16),
        allowNull: false,
        defaultValue: "live",
      });
      await queryInterface.addIndex("site_visits", ["environment"]).catch(() => {});
    }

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

    const blogCount = await BlogPost.count();
    if (blogCount === 0 && Array.isArray(seedPosts) && seedPosts.length > 0) {
      await BlogPost.bulkCreate(
        seedPosts.map((post) => ({
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt || "",
          category: post.category || "Investment Insights",
          date: post.date || "",
          read: post.read || "5 min read",
          author: post.author || "Editorial Desk",
          role: post.role || "Real Estate Advisory",
          byline: post.byline || post.author || "Editorial Desk",
          published: post.published || "",
          time: post.time || "",
          coords: post.coords || "",
          image: post.image || "/assets/blog-1.webp",
          hero: post.hero || post.image || "/assets/blog-1.webp",
          featured: Boolean(post.featured),
          status: "published",
          body: JSON.stringify(post.body || []),
        })),
      );
    }
  })().catch((error) => {
    globalForInit.__canttSequelizeReady = null;
    throw error;
  });

  globalForInit.__canttSequelizeReady = init;
  return init;
}

export { sequelize, AdminUser, Enquiry, SiteVisit, BlogPost };
