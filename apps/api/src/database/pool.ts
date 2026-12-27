import "dotenv/config"
import { Pool } from "pg"

const {
    DB_HOST,
    DB_PORT,
    DB_NAME,
    DB_USER,
    DB_PASSWORD,
    DB_POOL_MAX,
} = process.env;

export const pool = new Pool({
    host: DB_HOST,
    port: Number(DB_PORT) || 5432,
    database: DB_NAME,
    user: DB_USER,
    password: DB_PASSWORD,
    max: Number(DB_POOL_MAX) || 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
});

pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error);
});