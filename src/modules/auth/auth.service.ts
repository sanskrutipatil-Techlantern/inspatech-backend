import bcrypt from "bcrypt";
import { AppDataSource } from "../../config/data-source";
import { User } from "../../entities/user.entity";
import { signToken } from "../../utils/jwt";

export class AuthService {
  private userRepo = AppDataSource.getRepository(User);

  async login(email: string, password: string) {
    const user = await this.userRepo.findOne({
      where: { email, isActive: true },
      relations: ["roles", "roles.role"]
    });

    if (!user) throw new Error("Invalid credentials");

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new Error("Invalid credentials");

    const roles = user.roles.map(r => r.role.roleName);

    const token = signToken({
      userId: user.id,
      roles
    });

    return { token };
  }
}
