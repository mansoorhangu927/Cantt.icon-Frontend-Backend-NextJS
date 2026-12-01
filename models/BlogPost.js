import { DataTypes } from "sequelize";
import { sequelize } from "../lib/sequelize.js";

const BlogPost = sequelize.define(
  "BlogPost",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    slug: {
      type: DataTypes.STRING(190),
      allowNull: false,
      unique: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    excerpt: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: "Investment Insights",
    },
    date: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: "",
    },
    read: {
      type: DataTypes.STRING(40),
      allowNull: false,
      defaultValue: "5 min read",
      field: "read_time",
    },
    author: {
      type: DataTypes.STRING(120),
      allowNull: false,
      defaultValue: "Editorial Desk",
    },
    role: {
      type: DataTypes.STRING(120),
      allowNull: false,
      defaultValue: "Real Estate Advisory",
    },
    byline: {
      type: DataTypes.STRING(120),
      allowNull: false,
      defaultValue: "Editorial Desk",
    },
    published: {
      type: DataTypes.STRING(80),
      allowNull: false,
      defaultValue: "",
      field: "published_label",
    },
    time: {
      type: DataTypes.STRING(40),
      allowNull: false,
      defaultValue: "",
    },
    coords: {
      type: DataTypes.STRING(190),
      allowNull: false,
      defaultValue: "",
    },
    image: {
      type: DataTypes.STRING(500),
      allowNull: false,
      defaultValue: "/assets/blog-1.webp",
    },
    hero: {
      type: DataTypes.STRING(500),
      allowNull: false,
      defaultValue: "/assets/blog-1.webp",
    },
    featured: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "published",
    },
    metaTitle: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: "",
      field: "meta_title",
    },
    metaDescription: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: "",
      field: "meta_description",
    },
    body: {
      type: DataTypes.TEXT("long"),
      allowNull: false,
    },
  },
  {
    tableName: "blog_posts",
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ["category"] },
      { fields: ["status"] },
      { fields: ["featured"] },
    ],
  },
);

export default BlogPost;
