// Prisma configuration file
// This file configures Prisma CLI behavior
import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Load environment variables
config();

export default defineConfig({
  schema: "./prisma/schema.prisma",
  migrations: {
    path: "./prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL || "",
  },
});
