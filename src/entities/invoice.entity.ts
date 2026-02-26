import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn
} from "typeorm";
import { Job } from "./job.entity";
import { User } from "./user.entity";

@Entity({ name: "invoices" })
export class Invoice {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     IDENTIFIERS
  ========================== */
  @Column({ name: "invoice_number", unique: true })
  invoiceNumber!: string;

  @Column({ name: "po_number", nullable: true })
  poNumber?: string;

  /* =========================
     AMOUNTS
  ========================== */
  @Column({ type: "decimal" })
  amount!: number;

  @Column({ type: "decimal" })
  tax!: number;

  @Column({ name: "total_amount", type: "decimal" })
  totalAmount!: number;

  @Column({ name: "paid_amount", type: "decimal", default: 0 })
  paidAmount!: number;

  /* =========================
     STATUS & DATES
  ========================== */
  @Column({
    default: "GENERATED"
  })
  status!: "GENERATED" | "SENT" | "PAID" | "CANCELLED";

  @CreateDateColumn({ name: "generated_at" })
  generatedAt!: Date;

  @Column({ name: "issued_at", nullable: true })
  issuedAt?: Date;

  @Column({ name: "due_date", type: "date", nullable: true })
  dueDate?: string;

  /* =========================
     RELATIONS
  ========================== */
  @ManyToOne(() => Job)
  @JoinColumn({ name: "job_id" })
  job!: Job;

  @ManyToOne(() => User)
  @JoinColumn({ name: "generated_by" })
  generatedBy!: User;
}
