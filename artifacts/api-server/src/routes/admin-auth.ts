import { Router, type IRouter } from "express";
import jwt from "jsonwebtoken";
import { AdminLoginBody } from "@workspace/api-zod";

const router: IRouter = Router();

const SECRET = process.env["SESSION_SECRET"] ?? "fallback-dev-secret";
const ADMIN_PASSWORD = process.env["ADMIN_PASSWORD"] ?? "oaksbureau2024";

router.post("/admin/login", async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Password is required" });
    return;
  }

  if (parsed.data.password !== ADMIN_PASSWORD) {
    req.log.warn("Failed admin login attempt");
    res.status(401).json({ error: "Incorrect password" });
    return;
  }

  const expiresIn = 60 * 60 * 24 * 7; // 7 days
  const token = jwt.sign({ role: "admin" }, SECRET, { expiresIn });
  const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString();

  req.log.info("Admin login successful");
  res.json({ token, expiresAt });
});

export default router;
