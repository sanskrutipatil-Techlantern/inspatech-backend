import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn
} from "typeorm";
import { User } from "./user.entity";

@Entity({ name: "audit_logs" })
export class AuditLog {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     WHAT CHANGED
  ========================== */
  @Column({ name: "entity_type" })
  entityType!: string; // e.g. CHALLAN, JOB, INVOICE

  @Column({ name: "entity_id", type: "uuid" })
  entityId!: string;

  @Column()
  action!: string; // CREATE, UPDATE, VERIFY, APPROVE, etc.

  /* =========================
     CHANGE SNAPSHOT
  ========================== */
  @Column({ name: "old_value", type: "jsonb", nullable: true })
  oldValue?: Record<string, any>;

  @Column({ name: "new_value", type: "jsonb", nullable: true })
  newValue?: Record<string, any>;

  /* =========================
     WHO & WHEN
  ========================== */
  @ManyToOne(() => User)
  @JoinColumn({ name: "performed_by" })
  performedBy!: User;

  @CreateDateColumn({ name: "performed_at" })
  performedAt!: Date;
}
