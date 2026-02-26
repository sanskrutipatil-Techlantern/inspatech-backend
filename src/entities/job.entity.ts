import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn
} from "typeorm";
import { Customer } from "./customer.entity";
import { Challan } from "./challan.entity";

@Entity({ name: "jobs" })
export class Job {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "job_code", unique: true })
  jobCode!: string;

  @Column({ name: "job_title" })
  jobTitle!: string;

  @Column({ default: "MEDIUM" })
  priority!: "LOW" | "MEDIUM" | "HIGH";

  @Column()
  status!:
    | "JOB_CREATED"
    | "MACHINE_ASSIGNED"
    | "ENGINEER_ASSIGNED"
    | "INSPECTION_COMPLETED"
    | "REPORT_APPROVED"
    | "INVOICED"
    | "PAID"
    | "CLOSED";

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @Column({ name: "completed_at", nullable: true })
  completedAt?: Date;

  /* =========================
     RELATIONS
  ========================== */
  @ManyToOne(() => Customer, (c) => c.jobs)
  @JoinColumn({ name: "customer_id" })
  customer!: Customer;

  @ManyToOne(() => Challan, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "challan_id" })
  challan!: Challan;
}
