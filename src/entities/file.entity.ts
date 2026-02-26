import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn
} from "typeorm";
import { User } from "./user.entity";

@Entity({ name: "files" })
export class File {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  /* =========================
     FILE INFO
  ========================== */
  @Column({ name: "file_name" })
  fileName!: string;

  @Column({ name: "file_type" })
  fileType!: string;

  @Column({ name: "file_path", type: "text" })
  filePath!: string;

  /* =========================
     POLYMORPHIC LINK
  ========================== */
  @Column({ name: "entity_type", nullable: true })
  entityType?: string; // CHALLAN, REPORT, INVOICE

  @Column({ name: "entity_id", type: "uuid", nullable: true })
  entityId?: string;

  /* =========================
     AUDIT
  ========================== */
  @ManyToOne(() => User)
  @JoinColumn({ name: "uploaded_by" })
  uploadedBy!: User;

  @CreateDateColumn({ name: "uploaded_at" })
  uploadedAt!: Date;
}
