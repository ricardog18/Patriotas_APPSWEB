// Load environment variables from .env when using prisma.config.ts
// See: https://www.prisma.io/docs/orm/reference/prisma-config-reference#using-environment-variables
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    seed: "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
