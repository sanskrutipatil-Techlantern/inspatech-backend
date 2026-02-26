import { Router } from "express";
import { ChallanItemsController } from "./challan-items.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";

const router = Router();
const controller = new ChallanItemsController();

/**
 * @swagger
 * tags:
 *   name: Challan Items
 *   description: Manage challan items within a challan
 */

/**
 * @swagger
 * /challans/{challanId}/items:
 *   post:
 *     summary: Add item to a challan
 *     tags: [Challan Items]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: challanId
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
 *               - partNumber
 *               - quantity
 *               - inspectionType
 *             properties:
 *               partNumber:
 *                 type: string
 *                 example: P-001
 *               description:
 *                 type: string
 *               specifications:
 *                 type: string
 *               quantity:
 *                 type: number
 *                 example: 5
 *               inspectionType:
 *                 type: string
 *                 example: DIMENSIONAL
 *     responses:
 *       201:
 *         description: Item added successfully
 */
router.post(
  "/:challanId/items",
  authMiddleware,
  requireRole("CUSTOMER"),
  controller.addItem
);

/**
 * @swagger
 * /challans/{challanId}/items:
 *   get:
 *     summary: Get items of a challan
 *     tags: [Challan Items]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: challanId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of challan items
 */
router.get(
  "/:challanId/items",
  authMiddleware,
  controller.getItems
);

/**
 * @swagger
 * /challans/items/{itemId}:
 *   put:
 *     summary: Update a challan item
 *     tags: [Challan Items]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: itemId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               description:
 *                 type: string
 *               specifications:
 *                 type: string
 *               quantity:
 *                 type: number
 *               inspectionType:
 *                 type: string
 *     responses:
 *       200:
 *         description: Item updated successfully
 */
router.put(
  "/items/:itemId",
  authMiddleware,
  requireRole("CUSTOMER"),
  controller.updateItem
);

/**
 * @swagger
 * /challans/items/{itemId}:
 *   delete:
 *     summary: Delete a challan item
 *     tags: [Challan Items]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: itemId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Item deleted successfully
 */
router.delete(
  "/items/:itemId",
  authMiddleware,
  requireRole("CUSTOMER"),
  controller.deleteItem
);

export default router;
