import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, blogPostsTable } from "@workspace/db";
import {
  CreateBlogPostBody,
  UpdateBlogPostBody,
  GetBlogPostParams,
  UpdateBlogPostParams,
  DeleteBlogPostParams,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/admin-auth";

const router: IRouter = Router();

router.get("/admin/blog", requireAdmin, async (req, res): Promise<void> => {
  const posts = await db
    .select()
    .from(blogPostsTable)
    .orderBy(blogPostsTable.displayOrder, blogPostsTable.createdAt);
  res.json(posts.reverse());
});

router.post("/admin/blog", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreateBlogPostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [post] = await db.insert(blogPostsTable).values(parsed.data).returning();
  req.log.info({ postId: post.id }, "Blog post created");
  res.status(201).json(post);
});

router.get("/admin/blog/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = GetBlogPostParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  const [post] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.id, params.data.id));
  if (!post) { res.status(404).json({ error: "Post not found" }); return; }
  res.json(post);
});

router.put("/admin/blog/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateBlogPostParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const parsed = UpdateBlogPostBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [post] = await db
    .update(blogPostsTable)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(blogPostsTable.id, params.data.id))
    .returning();
  if (!post) { res.status(404).json({ error: "Post not found" }); return; }
  req.log.info({ postId: post.id }, "Blog post updated");
  res.json(post);
});

router.delete("/admin/blog/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteBlogPostParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const [deleted] = await db.delete(blogPostsTable).where(eq(blogPostsTable.id, params.data.id)).returning({ id: blogPostsTable.id });
  if (!deleted) { res.status(404).json({ error: "Post not found" }); return; }
  req.log.info({ postId: params.data.id }, "Blog post deleted");
  res.json({ success: true });
});

export default router;
