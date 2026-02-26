import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn
} from "typeorm";
import { Challan } from "./challan.entity";

@Entity({ name: "challan_items" })
export class ChallanItem {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "part_number" })
  partNumber!: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  @Column({ type: "text", nullable: true })
  specifications?: string;

  @Column()
  quantity!: number;

  @Column({ name: "inspection_type" })
  inspectionType!: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  /* =========================
     RELATION
  ========================== */
  @ManyToOne(() => Challan, (c) => c.items, { onDelete: "CASCADE" })
  @JoinColumn({ name: "challan_id" })
  challan!: Challan;
}
