import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import challanRoutes from "../modules/challans/challan.routes";
import challanItemsRoutes from "../modules/challans/challan-items.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/challans", challanRoutes);

router.use("/challans", challanItemsRoutes);

export default router;
