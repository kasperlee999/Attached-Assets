import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, siteSettingsTable } from "@workspace/db";
import { requireAdmin } from "../middlewares/admin-auth";

const router: IRouter = Router();

async function getAllSettings(): Promise<Record<string, string>> {
  const rows = await db.select().from(siteSettingsTable);
  return Object.fromEntries(rows.map(r => [r.key, r.value]));
}

router.get("/settings", async (req, res): Promise<void> => {
  const settings = await getAllSettings();
  res.json(settings);
});

router.put("/settings", requireAdmin, async (req, res): Promise<void> => {
  const body = req.body as Record<string, string>;
  if (!body || typeof body !== "object") {
    res.status(400).json({ error: "Body must be a key-value object" });
    return;
  }

  const entries = Object.entries(body).filter(
    ([k, v]) => typeof k === "string" && typeof v === "string"
  );

  if (entries.length === 0) {
    res.status(400).json({ error: "No valid key-value pairs provided" });
    return;
  }

  await db.transaction(async (tx) => {
    for (const [key, value] of entries) {
      await tx
        .insert(siteSettingsTable)
        .values({ key, value })
        .onConflictDoUpdate({
          target: siteSettingsTable.key,
          set: { value, updatedAt: new Date() },
        });
    }
  });

  const updated = await getAllSettings();
  req.log.info({ keys: entries.map(([k]) => k) }, "Site settings updated");
  res.json(updated);
});

export default router;
