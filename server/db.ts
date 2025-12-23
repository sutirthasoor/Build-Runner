import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// Dummy connection to allow server to start without DB
// In a real app, we would throw error if DATABASE_URL is missing
// but here we are building a frontend-focused demo.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL || "postgres://dummy:dummy@localhost:5432/dummy" });
export const db = drizzle(pool, { schema });
