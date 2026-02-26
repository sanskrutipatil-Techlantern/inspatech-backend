import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn
} from "typeorm";
import { Job } from "./job.entity";
import { Engineer } from "./engineer.entity";
import { User } from "./user.entity";

@Entity({ name: "engineer_allocations" })
export class EngineerAllocation {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Job)
  @JoinColumn({ name: "job_id" })
  job!: Job;

  @ManyToOne(() => Engineer)
  @JoinColumn({ name: "engineer_id" })
  engineer!: Engineer;

  @ManyToOne(() => User)
  @JoinColumn({ name: "assigned_by" })
  assignedBy!: User;

  @Column({
    name: "assignment_type",
    type: "varchar"
  })
  assignmentType!: "AUTO" | "MANUAL";

  @CreateDateColumn({ name: "assigned_at" })
  assignedAt!: Date;

  @Column({ type: "text", nullable: true })
  remarks?: string;
}
