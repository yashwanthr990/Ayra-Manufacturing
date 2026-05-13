import { Router } from "express";
import { db, quotesTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(quotesTable);
    res.json({
      totalQuotes: count,
      countriesServed: 25,
      projectsDelivered: 500,
      qualityRate: 99.7,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
