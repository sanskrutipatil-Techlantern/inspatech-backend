import { AppDataSource } from "../../config/data-source";
import { Challan } from "../../entities/challan.entity";
import { ChallanItem } from "../../entities/challan-item.entity";
import { Job } from "../../entities/job.entity";

export class ChallanService {
  private challanRepo = AppDataSource.getRepository(Challan);
  private itemRepo = AppDataSource.getRepository(ChallanItem);
  private jobRepo = AppDataSource.getRepository(Job);

  /* =========================
     CREATE CHALLAN (MANUAL)
  ========================== */
  async createManual(userId: string, data: any) {
    const challan = this.challanRepo.create({
      challanNumber: data.challanNumber,
      challanDate: data.challanDate,
      poNumber: data.poNumber,
      priority: data.priority ?? "MEDIUM",
      remarks: data.remarks,
      challanSource: "MANUAL_ENTRY",
      enteredBy: { id: userId },
      status: "PENDING_VERIFICATION"
    });

    return this.challanRepo.save(challan);
  }

  /* =========================
     GET MY CHALLANS
  ========================== */
  async getByUser(userId: string) {
    return this.challanRepo.find({
      where: { enteredBy: { id: userId } },
      relations: ["items"],
      order: { createdAt: "DESC" }
    });
  }

  /* =========================
     VERIFY CHALLAN
  ========================== */
  async verify(
    challanId: string,
    adminId: string
  ) {
    const challan = await this.challanRepo.findOne({
      where: { id: challanId },
      relations: ["customer"]
    });

    if (!challan) {
      throw new Error("Challan not found");
    }

    // 🚫 STATE VALIDATION
    if (challan.status !== "PENDING_VERIFICATION") {
      throw new Error(
        `Cannot verify challan in status ${challan.status}`
      );
    }

    // 🚫 MUST HAVE AT LEAST ONE ITEM
    const itemCount = await this.itemRepo.count({
      where: { challan: { id: challanId } }
    });

    if (itemCount === 0) {
      throw new Error(
        "Cannot verify challan without at least one item"
      );
    }

    // ✅ UPDATE CHALLAN STATUS
    challan.status = "VERIFIED";
    challan.verifiedBy = { id: adminId } as any;
    challan.verifiedAt = new Date();

    await this.challanRepo.save(challan);

    // ✅ CREATE JOB
    const job = this.jobRepo.create({
      jobCode: `JOB-${Date.now()}`,
      jobTitle: `Inspection for ${challan.challanNumber}`,
      challan: challan,
      customer: challan.customer,
      priority: challan.priority,
      status: "JOB_CREATED"
    });

    return this.jobRepo.save(job);
  }

  /* =========================
     REJECT CHALLAN
  ========================== */
  async reject(
    challanId: string,
    reason: string,
    adminId: string
  ) {
    const challan = await this.challanRepo.findOneBy({
      id: challanId
    });

    if (!challan) {
      throw new Error("Challan not found");
    }

    // 🚫 STATE VALIDATION
    if (challan.status !== "PENDING_VERIFICATION") {
      throw new Error(
        `Cannot reject challan in status ${challan.status}`
      );
    }

    // ✅ UPDATE STATUS
    challan.status = "REJECTED";
    challan.rejectionReason = reason;
    challan.verifiedBy = { id: adminId } as any;
    challan.verifiedAt = new Date();

    return this.challanRepo.save(challan);
  }
}
