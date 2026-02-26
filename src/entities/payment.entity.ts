import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn
} from "typeorm";
import { Invoice } from "./invoice.entity";
import { User } from "./user.entity";

@Entity({ name: "payments" })
export class Payment {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     PAYMENT DETAILS
  ========================== */
  @Column({ name: "payment_date", type: "date" })
  paymentDate!: string;

  @Column({ type: "decimal" })
  amount!: number;

  @Column({ name: "payment_mode", nullable: true })
  paymentMode?: string;

  @Column({ type: "text", nullable: true })
  remarks?: string;

  /* =========================
     RELATIONS
  ========================== */
  @ManyToOne(() => Invoice)
  @JoinColumn({ name: "invoice_id" })
  invoice!: Invoice;

  @ManyToOne(() => User)
  @JoinColumn({ name: "recorded_by" })
  recordedBy!: User;
}
