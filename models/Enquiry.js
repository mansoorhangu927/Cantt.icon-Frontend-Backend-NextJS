import { DataTypes } from "sequelize";
import { sequelize } from "../lib/sequelize.js";

const Enquiry = sequelize.define(
  "Enquiry",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(160),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(190),
      allowNull: false,
    },
    interest: {
      type: DataTypes.STRING(80),
      allowNull: false,
      defaultValue: "Commercial Shop",
    },
    budget: {
      type: DataTypes.STRING(80),
      allowNull: false,
      defaultValue: "",
    },
    date: {
      type: DataTypes.STRING(40),
      allowNull: false,
      defaultValue: "",
      field: "preferred_date",
    },
    time: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: "",
      field: "preferred_time",
    },
    status: {
      type: DataTypes.STRING(40),
      allowNull: false,
      defaultValue: "New",
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    source: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: "Website",
    },
  },
  {
    tableName: "enquiries",
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ["status"] },
      { fields: ["created_at"] },
    ],
  },
);

export default Enquiry;
