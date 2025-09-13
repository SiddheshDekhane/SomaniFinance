import { Service } from "typedi";
import {
  comparePassword,
  generateJWTToken,
  hashPassword,
} from "../utils/utils";
import { User } from "../models/User";

@Service()
export class UserService {
  async signUp(username: string, password: string) {
    const user = await User.findOne({ where: { username } });

    if (user) {
      return [false, "User already exists"];
    }

    const passwordHash = await hashPassword(password);

    await User.create({
      username,
      password_hash: passwordHash,
      created_at: new Date(),
    });
    return [true, "User created"];
  }

  async login(username: string, password: string): Promise<[boolean, any]> {
    const user = await User.findOne({ where: { username } });

    if (!user) {
      return [false, "User does not exist"];
    }

    const isValidPassword = await comparePassword(password, user.password_hash);

    if (!isValidPassword) {
      return [false, "Incorrect password"];
    }

    const token = generateJWTToken(user.id, username);

    return [true, { token, user: { id: user.id, username: username } }];
  }
}
