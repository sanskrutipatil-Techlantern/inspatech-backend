import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany
} from "typeorm";
import { MachineAllocation } from "./machine-allocation.entity";

@Entity({ name: "machines" })
export class Machine {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "machine_name" })
  machineName!: string;

  @Column({ name: "machine_type" })
  machineType!: string;

  @Column({ type: "jsonb", nullable: true })
  capability?: Record<string, any>;

  @Column({
    type: "varchar",
    default: "IDLE"
  })
  status!: "IDLE" | "BUSY" | "MAINTENANCE";

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  /* =========================
     RELATIONS
  ========================== */
  @OneToMany(() => MachineAllocation, (ma) => ma.machine)
  allocations!: MachineAllocation[];
}
