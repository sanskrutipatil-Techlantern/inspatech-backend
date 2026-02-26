import { Request, Response } from "express";
import { ChallanService } from "./challan.service";
import {
  createChallanSchema,
  verifyChallanSchema,
  rejectChallanSchema
} from "./challan.validators";

const service = new ChallanService();

export class ChallanController {

  async createChallan(req: Request, res: Response) {
    const data = createChallanSchema.parse(req.body);

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const challan = await service.createManual(req.user.userId, data);
    res.status(201).json(challan);
  }

  async getMyChallans(req: Request, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const challans = await service.getByUser(req.user.userId);
    res.json(challans);
  }

  async verifyChallan(req: Request, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({ message: "Invalid ID parameter" });
    }

    const data = verifyChallanSchema?.parse(req.body) || {};
    const job = await service.verify(id, data, req.user.userId);
    res.json(job);
  }


  async rejectChallan(req: Request, res: Response) {
    const data = rejectChallanSchema.parse(req.body);

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { id } = req.params;
    if (typeof id !== "string") {
      return res.status(400).json({ message: "Invalid ID parameter" });
    }

    await service.reject(id, data.rejectionReason, req.user.userId);
    res.json({ message: "Rejected" });
  }
}
