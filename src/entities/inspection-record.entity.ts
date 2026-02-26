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

@Entity({ name: "inspection_records" })
export class InspectionRecord {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     MEASUREMENT DATA
  ========================== */
  @Column({ name: "parameter_name" })
  parameterName!: string;

  @Column({ name: "measured_value" })
  measuredValue!: string;

  @Column({ nullable: true })
  unit?: string;

  /* =========================
     AUDIT
  ========================== */
  @ManyToOne(() => User)
  @JoinColumn({ name: "recorded_by" })
  recordedBy!: User;

  @CreateDateColumn({ name: "recorded_at" })
  recordedAt!: Date;

  /* =========================
     RELATION
  ========================== */
  @ManyToOne(() => Job)
  @JoinColumn({ name: "job_id" })
  job!: Job;
}
