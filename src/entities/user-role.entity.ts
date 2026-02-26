import {
  Entity,
  ManyToOne,
  JoinColumn,
  PrimaryColumn
} from "typeorm";
import { User } from "./user.entity";
import { Role } from "./role.entity";

@Entity({ name: "user_roles" })
export class UserRole {
  @PrimaryColumn({ name: "user_id", type: "uuid" })
  userId!: string;

  @PrimaryColumn({ name: "role_id", type: "int" })
  roleId!: number;

  @ManyToOne(() => User, (user) => user.roles, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @ManyToOne(() => Role, (role) => role.users, { onDelete: "CASCADE" })
  @JoinColumn({ name: "role_id" })
  role!: Role;
}
