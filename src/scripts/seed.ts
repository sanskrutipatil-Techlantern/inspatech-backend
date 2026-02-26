import { AppDataSource } from "../config/data-source";
import { seedRoles } from "./seed-roles";
import { seedUsers } from "./seed-users";
import { seedCustomers } from "./seed-customers";
import { seedMachines } from "./seed-machines";

async function runSeed() {
  await AppDataSource.initialize();

  await seedRoles();
  await seedUsers();
  await seedCustomers();
  await seedMachines();

  console.log("🎉 All seed data created");
  process.exit(0);
}

runSeed();
