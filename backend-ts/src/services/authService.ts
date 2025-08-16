import User from '../models/user';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export const login = async (email: string, password: string) => {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;
  const token = jwt.sign({ id: user.id, email: user.email }, env.jwtSecret as string, { expiresIn: '1h' });
  return { token };
};

export const createAdminIfNotExists = async () => {
  const admin = await User.findOne({ where: { email: env.adminEmail } });
  if (!admin) {
    const hashedPassword = await bcrypt.hash(env.adminPassword as string, 10);
    await User.create({ email: env.adminEmail, password: hashedPassword });
  }
};
