import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn
} from "typeorm";
import { Job } from "./job.entity";
import { Machine } from "./machine.entity";
import { User } from "./user.entity";

@Entity({ name: "machine_allocations" })
export class MachineAllocation {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Job)
  @JoinColumn({ name: "job_id" })
  job!: Job;

  @ManyToOne(() => Machine)
  @JoinColumn({ name: "machine_id" })
  machine!: Machine;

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
