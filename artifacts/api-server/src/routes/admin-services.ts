import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, servicesItemsTable } from "@workspace/db";
import {
  CreateServiceItemBody,
  UpdateServiceItemBody,
  UpdateServiceItemParams,
  DeleteServiceItemParams,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/admin-auth";

const router: IRouter = Router();

router.get("/admin/services", requireAdmin, async (req, res): Promise<void> => {
  const items = await db
    .select()
    .from(servicesItemsTable)
    .orderBy(servicesItemsTable.displayOrder);
  res.json(items);
});

router.post("/admin/services", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreateServiceItemBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [item] = await db.insert(servicesItemsTable).values(parsed.data).returning();
  req.log.info({ itemId: item.id }, "Service item created");
  res.status(201).json(item);
});

router.put("/admin/services/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateServiceItemParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const parsed = UpdateServiceItemBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [item] = await db
    .update(servicesItemsTable)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(servicesItemsTable.id, params.data.id))
    .returning();
  if (!item) { res.status(404).json({ error: "Service not found" }); return; }
  req.log.info({ itemId: item.id }, "Service item updated");
  res.json(item);
});

router.delete("/admin/services/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteServiceItemParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const [deleted] = await db.delete(servicesItemsTable).where(eq(servicesItemsTable.id, params.data.id)).returning({ id: servicesItemsTable.id });
  if (!deleted) { res.status(404).json({ error: "Service not found" }); return; }
  res.json({ success: true });
});

export default router;
