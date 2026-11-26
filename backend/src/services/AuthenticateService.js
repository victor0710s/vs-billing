import bcrypt from 'bcrypt';
import prisma from '../lib/prisma.js';

class AuthenticateService {
  async execute({ email, password }) {
    const user = await prisma.users.findUnique({
      where: {
        email
      }
    });
    if (!user) {
      throw new Error("Email ou senha inválidos");
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatch) {
      throw new Error("Email ou senha inválidos");
    }

    if (!user.emailVerified) {
      throw new Error("Confirme seu e-mail antes de realizar o login!");
    }

    const { passwordHash, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }
}

export default new AuthenticateService();