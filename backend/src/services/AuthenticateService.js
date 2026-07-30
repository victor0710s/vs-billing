import bcrypt from 'bcrypt';
import prisma from '../lib/prisma.js';
// import User from '../models/User.js';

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

    return user;
  }
}

export default new AuthenticateService();