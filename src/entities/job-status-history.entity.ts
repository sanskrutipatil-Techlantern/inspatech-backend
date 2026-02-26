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

@Entity({ name: "job_status_history" })
export class JobStatusHistory {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     STATUS CHANGE
  ========================== */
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

  /* =========================
     RELATIONS
  ========================== */
  @ManyToOne(() => Job)
  @JoinColumn({ name: "job_id" })
  job!: Job;

  @ManyToOne(() => User)
  @JoinColumn({ name: "changed_by" })
  changedBy!: User;

  @CreateDateColumn({ name: "changed_at" })
  changedAt!: Date;
}
