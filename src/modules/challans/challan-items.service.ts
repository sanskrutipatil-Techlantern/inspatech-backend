import { AppDataSource } from "../../config/data-source";
import { Challan } from "../../entities/challan.entity";
import { ChallanItem } from "../../entities/challan-item.entity";

export class ChallanItemsService {
  private challanRepo = AppDataSource.getRepository(Challan);
  private itemRepo = AppDataSource.getRepository(ChallanItem);

  async ensureEditable(challanId: string) {
    const challan = await this.challanRepo.findOneByOrFail({ id: challanId });

    if (challan.status !== "PENDING_VERIFICATION") {
      throw new Error("Challan is not editable");
    }

    return challan;
  }

  async addItem(challanId: string, data: any) {
    await this.ensureEditable(challanId);

    return this.itemRepo.save({
      ...data,
      challan: { id: challanId }
    });
  }

  async updateItem(itemId: string, data: any) {
    const item = await this.itemRepo.findOne({
      where: { id: itemId },
      relations: ["challan"]
    });

    if (!item) throw new Error("Item not found");
    if (item.challan.status !== "PENDING_VERIFICATION") {
      throw new Error("Cannot edit items after verification");
    }

    Object.assign(item, data);
    return this.itemRepo.save(item);
  }

  async deleteItem(itemId: string) {
    const item = await this.itemRepo.findOne({
      where: { id: itemId },
      relations: ["challan"]
    });

    if (!item) throw new Error("Item not found");
    if (item.challan.status !== "PENDING_VERIFICATION") {
      throw new Error("Cannot delete items after verification");
    }

    await this.itemRepo.remove(item);
  }

  async getItems(challanId: string) {
    return this.itemRepo.find({
      where: { challan: { id: challanId } }
    });
  }
}
