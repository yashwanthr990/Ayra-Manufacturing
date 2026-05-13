import { Router } from "express";
import { db, quotesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { SubmitQuoteBody } from "@workspace/api-zod";
import { sendQuoteNotification } from "../mailer.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const quotes = await db.select().from(quotesTable).orderBy(quotesTable.createdAt);
    res.json(quotes.map(q => ({
      ...q,
      createdAt: q.createdAt.toISOString(),
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to list quotes");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  const parsed = SubmitQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed", details: parsed.error.issues });
    return;
  }

  try {
    const [quote] = await db.insert(quotesTable).values(parsed.data).returning();
    const quoteResponse = { ...quote, createdAt: quote.createdAt.toISOString() };
    res.status(201).json(quoteResponse);

    sendQuoteNotification(quoteResponse).catch((err) => {
      req.log.error({ err }, "Failed to send quote notification email");
    });
  } catch (err) {
    req.log.error({ err }, "Failed to submit quote");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  try {
    const [quote] = await db.select().from(quotesTable).where(eq(quotesTable.id, id));
    if (!quote) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json({ ...quote, createdAt: quote.createdAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Failed to get quote");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
