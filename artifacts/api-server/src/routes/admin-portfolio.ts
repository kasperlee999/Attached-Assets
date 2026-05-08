import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, portfolioItemsTable } from "@workspace/db";
import {
  CreatePortfolioItemBody,
  UpdatePortfolioItemBody,
  UpdatePortfolioItemParams,
  DeletePortfolioItemParams,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/admin-auth";

const router: IRouter = Router();

router.get("/admin/portfolio", requireAdmin, async (req, res): Promise<void> => {
  const items = await db
    .select()
    .from(portfolioItemsTable)
    .orderBy(portfolioItemsTable.displayOrder);
  res.json(items);
});

router.post("/admin/portfolio", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreatePortfolioItemBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [item] = await db.insert(portfolioItemsTable).values(parsed.data).returning();
  req.log.info({ itemId: item.id }, "Portfolio item created");
  res.status(201).json(item);
});

router.put("/admin/portfolio/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdatePortfolioItemParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const parsed = UpdatePortfolioItemBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [item] = await db
    .update(portfolioItemsTable)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(portfolioItemsTable.id, params.data.id))
    .returning();
  if (!item) { res.status(404).json({ error: "Item not found" }); return; }
  req.log.info({ itemId: item.id }, "Portfolio item updated");
  res.json(item);
});

router.delete("/admin/portfolio/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeletePortfolioItemParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const [deleted] = await db.delete(portfolioItemsTable).where(eq(portfolioItemsTable.id, params.data.id)).returning({ id: portfolioItemsTable.id });
  if (!deleted) { res.status(404).json({ error: "Item not found" }); return; }
  res.json({ success: true });
});

export default router;
