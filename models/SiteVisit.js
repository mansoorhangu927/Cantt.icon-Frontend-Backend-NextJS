import { DataTypes } from "sequelize";
import { sequelize } from "../lib/sequelize.js";

const SiteVisit = sequelize.define(
  "SiteVisit",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    visitorId: {
      type: DataTypes.STRING(64),
      allowNull: false,
      field: "visitor_id",
    },
    path: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: "/",
    },
    referrer: {
      type: DataTypes.STRING(500),
      allowNull: false,
      defaultValue: "",
    },
    userAgent: {
      type: DataTypes.STRING(500),
      allowNull: false,
      defaultValue: "",
      field: "user_agent",
    },
    environment: {
      type: DataTypes.STRING(16),
      allowNull: false,
      defaultValue: "live",
    },
  },
  {
    tableName: "site_visits",
    timestamps: true,
    updatedAt: false,
    underscored: true,
    indexes: [
      { fields: ["visitor_id"] },
      { fields: ["path"] },
      { fields: ["environment"] },
      { fields: ["created_at"] },
    ],
  },
);

export default SiteVisit;
