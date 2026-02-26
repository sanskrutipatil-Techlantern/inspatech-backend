import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany
} from "typeorm";
import { UserRole } from "./user-role.entity";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ name: "password_hash" })
  passwordHash!: string;

  @Column({ name: "is_active", default: true })
  isActive!: boolean;

  @CreateDateColumn({ name: "created_at" }) 
  createdAt!: Date;

  /* =========================
     RELATIONS
  ========================== */
  @OneToMany(() => UserRole, (ur) => ur.user)
  roles!: UserRole[];
}
