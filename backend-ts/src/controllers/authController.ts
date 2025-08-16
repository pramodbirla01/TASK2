import { Request, Response } from 'express';
import { login } from '../services/authService';

export const loginController = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  const result = await login(email, password);
  if (!result) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  res.json(result);
};
