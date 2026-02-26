import { AppDataSource } from "../config/data-source";
import { Role } from "../entities/role.entity";

export async function seedRoles() {
  const repo = AppDataSource.getRepository(Role);

  const roles = ["ADMIN", "ENGINEER", "CUSTOMER"];

  for (const roleName of roles) {
    const exists = await repo.findOne({ where: { roleName } });
    if (!exists) {
      await repo.save(repo.create({ roleName }));
    }
  }

  console.log("✅ Roles seeded");
}
