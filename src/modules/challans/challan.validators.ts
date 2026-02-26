import { z } from "zod";

/* =========================
   ITEM SCHEMA
========================== */

export const challanItemSchema = z.object({
  partNumber: z.string().min(1),
  description: z.string().optional(),
  specifications: z.string().optional(),
  quantity: z.number().int().positive(),
  inspectionType: z.string().min(1)
});

/* =========================
   CREATE CHALLAN
========================== */

export const createChallanSchema = z.object({
  challanNumber: z.string().min(1),
  challanDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  poNumber: z.string().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  remarks: z.string().optional(),

  items: z.array(challanItemSchema).optional()
});

/* =========================
   VERIFY / REJECT
========================== */

export const verifyChallanSchema = z
  .object({
    verificationRemarks: z.string().optional()
  })
  .optional();


export const rejectChallanSchema = z.object({
  rejectionReason: z.string().min(3)
});
