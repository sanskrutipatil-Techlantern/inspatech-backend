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
import { File } from "./file.entity";

@Entity({ name: "inspection_reports" })
export class InspectionReport {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     VERSIONING & RESULT
  ========================== */
  @Column()
  version!: number;

  @Column({
    nullable: true
  })
  result?: "PASS" | "FAIL" | "CONDITIONAL";

  /* =========================
     FILE
  ========================== */
  @ManyToOne(() => File)
  @JoinColumn({ name: "report_file_id" })
  reportFile!: File;

  /* =========================
     WORKFLOW & GOVERNANCE
  ========================== */
  @Column({ name: "is_locked", default: false })
  isLocked!: boolean;

  @Column({
    default: "DRAFT"
  })
  status!: "DRAFT" | "APPROVED" | "REJECTED";

  /* =========================
     AUDIT
  ========================== */
  @ManyToOne(() => User)
  @JoinColumn({ name: "created_by" })
  createdBy!: User;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "approved_by" })
  approvedBy?: User;

  @Column({ name: "approved_at", nullable: true })
  approvedAt?: Date;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  /* =========================
     RELATION
  ========================== */
  @ManyToOne(() => Job)
  @JoinColumn({ name: "job_id" })
  job!: Job;
}


