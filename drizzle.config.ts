import { type Config } from "drizzle-kit";

import { env } from "~/env";

export default {
  dialect: "postgresql",
  out: "./src/server/db",
  schema: "./src/server/db/schema.ts",
  dbCredentials: {
    url: env.POSTGRES_URL,
  },
  tablesFilter: ["crowdfunder_*"],
  strict: true,
} satisfies Config;
