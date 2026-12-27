import { Router } from "express";
import { pool } from "../../database/pool"

const router = Router();

router.get("/ready", async(_req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            status: "ok",
            database: "connected",
        });
    } catch (error) {
        console.error("Database health check failed: ", error);

        res.status(503).json({
            status: "error",
            database: "unavailable",
        });
    }
});

export default router;