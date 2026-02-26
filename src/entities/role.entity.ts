import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { UserRole } from "./user-role.entity";

@Entity({ name: "roles" })
export class Role {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "role_name", unique: true })
  roleName!: string;

  @OneToMany(() => UserRole, (ur) => ur.role)
  users!: UserRole[];
}
