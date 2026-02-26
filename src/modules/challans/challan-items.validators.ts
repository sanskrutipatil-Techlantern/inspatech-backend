import { z } from "zod";

export const createItemSchema = z.object({
  partNumber: z.string().min(1),
  description: z.string().optional(),
  specifications: z.string().optional(),
  quantity: z.number().int().positive(),
  inspectionType: z.string().min(1)
});

export const updateItemSchema = z.object({
  description: z.string().optional(),
  specifications: z.string().optional(),
  quantity: z.number().int().positive().optional(),
  inspectionType: z.string().min(1).optional()
});
