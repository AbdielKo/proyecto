import jwt from 'jsonwebtoken';
import { env } from '../config/env';

type JwtPayload = { id: number; email: string; roles?: string[] };

export function signToken(payload: JwtPayload): string {
  if (!env.jwtSecret) throw new Error('JWT secret not configured');
  return jwt.sign(payload, env.jwtSecret, { expiresIn: '7d' });
}
