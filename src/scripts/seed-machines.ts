import { faker } from "@faker-js/faker";
import { AppDataSource } from "../config/data-source";
import { Machine } from "../entities/machine.entity";

export async function seedMachines(count = 5) {
  const repo = AppDataSource.getRepository(Machine);

  for (let i = 0; i < count; i++) {
    await repo.save(
      repo.create({
        machineName: `CMM-${i + 1}`,
        machineType: "CMM",
        capability: {
          inspectionTypes: ["DIMENSIONAL"],
          accuracy: faker.number.int({ min: 1, max: 5 })
        }
      })
    );
  }

  console.log("✅ Machines seeded");
}
