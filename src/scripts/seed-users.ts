import bcrypt from "bcrypt";
import { faker } from "@faker-js/faker";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/user.entity";
import { UserRole } from "../entities/user-role.entity";
import { Role } from "../entities/role.entity";

export async function seedUsers() {
  const userRepo = AppDataSource.getRepository(User);
  const roleRepo = AppDataSource.getRepository(Role);
  const userRoleRepo = AppDataSource.getRepository(UserRole);

  const adminRole = await roleRepo.findOneByOrFail({ roleName: "ADMIN" });
  const engineerRole = await roleRepo.findOneByOrFail({ roleName: "ENGINEER" });
  const customerRole = await roleRepo.findOneByOrFail({ roleName: "CUSTOMER" });

  const passwordHash = await bcrypt.hash("password", 10);

  const users = [
    { email: "admin@test.com", role: adminRole },
    { email: "engineer@test.com", role: engineerRole },
    { email: "customer@test.com", role: customerRole }
  ];

  for (const u of users) {
    const user = await userRepo.save(
      userRepo.create({
        name: faker.person.fullName(),
        email: u.email,
        passwordHash
      })
    );

    await userRoleRepo.save(
      userRoleRepo.create({
        userId: user.id,
        roleId: u.role.id
      })
    );
  }

  console.log("✅ Users seeded");
}
