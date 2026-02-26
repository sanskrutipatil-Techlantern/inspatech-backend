import { Request, Response } from "express";
import { ChallanItemsService } from "./challan-items.service";
import {
  createItemSchema,
  updateItemSchema
} from "./challan-items.validators";

const service = new ChallanItemsService();

export class ChallanItemsController {
  async addItem(req: Request, res: Response) {
    const data = createItemSchema.parse(req.body);
    const item = await service.addItem(req.params.challanId as string, data);
    res.status(201).json(item);
  }

  async updateItem(req: Request, res: Response) {
    const data = updateItemSchema.parse(req.body);
    const item = await service.updateItem(req.params.itemId as string, data);
    res.json(item);
  }

  async deleteItem(req: Request, res: Response) {
    await service.deleteItem(req.params.itemId as string);
    res.json({ message: "Item deleted" });
  }

  async getItems(req: Request, res: Response) {
    const items = await service.getItems(req.params.challanId as string);
    res.json(items);
  }
}
