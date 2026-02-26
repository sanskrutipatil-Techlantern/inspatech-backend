import { faker } from "@faker-js/faker";
import { AppDataSource } from "../config/data-source";
import { Customer } from "../entities/customer.entity";

export async function seedCustomers(count = 5) {
  const repo = AppDataSource.getRepository(Customer);

  for (let i = 0; i < count; i++) {
    await repo.save(
      repo.create({
        companyName: faker.company.name(),
        contactPerson: faker.person.fullName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        billingAddress: faker.location.streetAddress()
      })
    );
  }

  console.log("✅ Customers seeded");
}
