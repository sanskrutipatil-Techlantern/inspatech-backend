import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany
} from "typeorm";
import { User } from "./user.entity";
import { EngineerAllocation } from "./engineer-allocation.entity";

@Entity({ name: "engineers" })
export class Engineer {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => User)
  user!: User;

  @Column({ type: "jsonb", nullable: true })
  skills?: Record<string, any>;

  @Column({ type: "varchar", nullable: true })
  shift?: "DAY" | "NIGHT";

  @Column({ name: "is_active", default: true })
  isActive!: boolean;

  /* =========================
     RELATIONS
  ========================== */
  @OneToMany(() => EngineerAllocation, (ea) => ea.engineer)
  allocations!: EngineerAllocation[];
}
