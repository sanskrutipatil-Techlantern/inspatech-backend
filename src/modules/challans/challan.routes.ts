import { Router } from "express";
import { ChallanController } from "./challan.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";

const router = Router();
const controller = new ChallanController();

/**
 * @swagger
 * tags:
 *   name: Challans
 *   description: Challan (My Requests) APIs
 */

/**
 * @swagger
 * /challans:
 *   post:
 *     summary: Create challan (manual entry)
 *     tags: [Challans]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - challanNumber
 *               - challanDate
 *             properties:
 *               challanNumber:
 *                 type: string
 *               challanDate:
 *                 type: string
 *                 example: "2024-01-01"
 *               priority:
 *                 type: string
 *                 example: HIGH
 *     responses:
 *       201:
 *         description: Challan created
 */
router.post(
  "/",
  authMiddleware,
  requireRole("CUSTOMER"),
  controller.createChallan
);

/**
 * @swagger
 * /challans/my:
 *   get:
 *     summary: Get my challans
 *     tags: [Challans]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of challans
 */
router.get(
  "/my",
  authMiddleware,
  requireRole("CUSTOMER"),
  controller.getMyChallans
);

/**
 * @swagger
 * /challans/{id}/verify:
 *   post:
 *     summary: Verify challan and create job
 *     tags: [Challans]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Challan verified
 */
router.post(
  "/:id/verify",
  authMiddleware,
  requireRole("ADMIN"),
  controller.verifyChallan
);

/**
 * @swagger
 * /challans/{id}/reject:
 *   post:
 *     summary: Reject challan
 *     tags: [Challans]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rejectionReason
 *             properties:
 *               rejectionReason:
 *                 type: string
 *                 example: "Missing PO details"
 *     responses:
 *       200:
 *         description: Challan rejected successfully
 */
router.post(
  "/:id/reject",
  authMiddleware,
  requireRole("ADMIN"),
  controller.rejectChallan
);

router.post(
  "/:id/reject",
  authMiddleware,
  requireRole("ADMIN"),
  controller.rejectChallan
);

export default router;
