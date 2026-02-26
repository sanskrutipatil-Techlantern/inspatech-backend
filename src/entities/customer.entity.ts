import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany
} from "typeorm";
import { Job } from "./job.entity"
import { Challan } from "./challan.entity";

@Entity({ name: "customers" })
export class Customer {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "company_name" })
  companyName!: string;

  @Column({ name: "contact_person", nullable: true })
  contactPerson?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ name: "billing_address", type: "text", nullable: true })
  billingAddress?: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  /* =========================
     RELATIONS
  ========================== */
  @OneToMany(() => Challan, (c) => c.customer)
  challans!: Challan[];

  @OneToMany(() => Job, (j) => j.customer)
  jobs!: Job[];
}
