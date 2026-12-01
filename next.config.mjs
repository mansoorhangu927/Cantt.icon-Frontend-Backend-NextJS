/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["sequelize", "mysql2"],
};

export default nextConfig;
