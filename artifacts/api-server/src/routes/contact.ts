import { Router, type IRouter } from "express";
import { SubmitContactBody } from "@workspace/api-zod";
import { db, leadsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request data" });
    return;
  }

  try {
    const [lead] = await db
      .insert(leadsTable)
      .values(parsed.data)
      .returning({ id: leadsTable.id });

    req.log.info({ leadId: lead.id, email: parsed.data.email }, "New contact lead saved");

    res.status(201).json({
      id: lead.id,
      message: "Thank you — we will be in touch within 24 hours.",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to save contact lead");
    res.status(500).json({ error: "Failed to save your inquiry. Please try again." });
  }
});

export default router;
