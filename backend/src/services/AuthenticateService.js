import bcrypt from "bcrypt";
import prisma from "../lib/prisma.js";

class AuthenticateService {
  async execute({ email, password }) {

    console.log("Email:", email);

    const user = await prisma.users.findUnique({
      where: {
        email,
      },
    });

    console.log("Usuário encontrado:", user);

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    console.log("Hash salvo:", user.passwordHash);

    const passwordMatch = await bcrypt.compare(
      password,
      user.passwordHash
    );

    console.log("Senha confere?", passwordMatch);

    if (!passwordMatch) {
      throw new Error("Senha inválida");
    }

    return user;
  }
}

export default new AuthenticateService();