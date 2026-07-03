import { drizzle } from "drizzle-orm/node-postgres";

import * as schema from "./schema.ts";

export function getDb(databaseUrl = process.env.DATABASE_URL) {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to create the database client.");
  }

  return drizzle(databaseUrl, { schema });
}
