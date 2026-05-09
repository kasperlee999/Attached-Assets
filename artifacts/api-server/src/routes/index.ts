import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import leadsRouter from "./leads";
import adminAuthRouter from "./admin-auth";
import adminBlogRouter from "./admin-blog";
import adminServicesRouter from "./admin-services";
import adminPortfolioRouter from "./admin-portfolio";
import adminAppointmentsRouter from "./admin-appointments";
import adminSettingsRouter from "./admin-settings";
import storageRouter from "./storage";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(leadsRouter);
router.use(adminAuthRouter);
router.use(adminBlogRouter);
router.use(adminServicesRouter);
router.use(adminPortfolioRouter);
router.use(adminAppointmentsRouter);
router.use(adminSettingsRouter);
router.use(storageRouter);

export default router;
