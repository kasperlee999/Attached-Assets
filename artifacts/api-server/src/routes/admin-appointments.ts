import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, appointmentsTable } from "@workspace/db";
import {
  CreateAppointmentBody,
  UpdateAppointmentBody,
  UpdateAppointmentParams,
  DeleteAppointmentParams,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/admin-auth";

const router: IRouter = Router();

router.get("/admin/appointments", requireAdmin, async (req, res): Promise<void> => {
  const items = await db
    .select()
    .from(appointmentsTable)
    .orderBy(appointmentsTable.createdAt);
  res.json(items.reverse());
});

router.post("/admin/appointments", async (req, res): Promise<void> => {
  const parsed = CreateAppointmentBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [item] = await db.insert(appointmentsTable).values(parsed.data).returning();
  req.log.info({ appointmentId: item.id }, "Appointment created");
  res.status(201).json(item);
});

router.patch("/admin/appointments/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateAppointmentParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const parsed = UpdateAppointmentBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [item] = await db
    .update(appointmentsTable)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(appointmentsTable.id, params.data.id))
    .returning();
  if (!item) { res.status(404).json({ error: "Appointment not found" }); return; }
  req.log.info({ appointmentId: item.id }, "Appointment updated");
  res.json(item);
});

router.delete("/admin/appointments/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteAppointmentParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid ID" }); return; }
  const [deleted] = await db.delete(appointmentsTable).where(eq(appointmentsTable.id, params.data.id)).returning({ id: appointmentsTable.id });
  if (!deleted) { res.status(404).json({ error: "Appointment not found" }); return; }
  res.json({ success: true });
});

export default router;
