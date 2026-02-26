import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn
} from "typeorm";
import { Customer } from "./customer.entity";
import { User } from "./user.entity";
import { File } from "./file.entity";
import { ChallanItem } from "./challan-item.entity";

@Entity({ name: "challans" })
export class Challan {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     BASIC DETAILS
  ========================== */
  @Column({ name: "challan_number" })
  challanNumber!: string;

  @Column({ name: "challan_date", type: "date" })
  challanDate!: string;

  @Column({ name: "po_number", nullable: true })
  poNumber?: string;

  @Column({
    name: "challan_source",
    type: "varchar"
  })
  challanSource!: "OCR_UPLOAD" | "MANUAL_ENTRY";

  /* =========================
     FILE & OCR
  ========================== */
  @ManyToOne(() => File, { nullable: true })
  @JoinColumn({ name: "challan_file_id" })
  challanFile?: File;

  @Column({ name: "ocr_raw_data", type: "jsonb", nullable: true })
  ocrRawData?: Record<string, any>;

  /* =========================
     PRIORITY & REMARKS
  ========================== */
  @Column({ default: "MEDIUM" })
  priority!: "LOW" | "MEDIUM" | "HIGH";

  @Column({ type: "text", nullable: true })
  remarks?: string;

  @Column({ name: "verification_remarks", type: "text", nullable: true })
  verificationRemarks?: string;

  @Column({ name: "rejection_reason", type: "text", nullable: true })
  rejectionReason?: string;

  /* =========================
     STATUS & AUDIT
  ========================== */
  @Column({ default: "PENDING_VERIFICATION" })
  status!: "PENDING_VERIFICATION" | "VERIFIED" | "REJECTED";

  @ManyToOne(() => User)
  @JoinColumn({ name: "entered_by" })
  enteredBy !: User;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "verified_by" })
  verifiedBy?: User;

  @Column({ name: "verified_at", nullable: true })
  verifiedAt?: Date;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  /* =========================
     RELATIONS
  ========================== */
  @ManyToOne(() => Customer, (c) => c.challans)
  @JoinColumn({ name: "customer_id" })
  customer!: Customer;

  @OneToMany(() => ChallanItem, (item) => item.challan)
  items!: ChallanItem[];
}
