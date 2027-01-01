import "dotenv/config";
import net from "node:net";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

// give each IP address longer to connect before Node moves on
net.setDefaultAutoSelectFamilyAttemptTimeout(2000);

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined!");
}

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 20000,
  idleTimeoutMillis: 30000,
  keepAlive: true,
  max: 10,
});

pool.on("connect", () => {
  console.log("New database connection established");
});

pool.on("error", (err) => {
  console.error("Unexpected database pool error:", err);
});

export const db = drizzle(pool);
