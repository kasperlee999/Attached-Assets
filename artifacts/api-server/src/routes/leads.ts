import { Router, type IRouter } from "express";
import { db, leadsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { DeleteLeadParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/leads", async (req, res) => {
  try {
    const leads = await db
      .select()
      .from(leadsTable)
      .orderBy(leadsTable.createdAt);
    res.json(leads.reverse());
  } catch (err) {
    req.log.error({ err }, "Failed to fetch leads");
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

router.delete("/leads/:id", async (req, res) => {
  const parsed = DeleteLeadParams.safeParse({ id: req.params["id"] });

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid lead ID" });
    return;
  }

  try {
    const deleted = await db
      .delete(leadsTable)
      .where(eq(leadsTable.id, parsed.data.id))
      .returning({ id: leadsTable.id });

    if (deleted.length === 0) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }

    req.log.info({ leadId: parsed.data.id }, "Lead deleted");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete lead");
    res.status(500).json({ error: "Failed to delete lead" });
  }
});

export default router;
