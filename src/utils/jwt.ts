import { sign, verify, Secret, SignOptions } from 'jsonwebtoken';
import env from '../config/env';

const secret: Secret = env.jwtSecret;

export const signToken = (payload: object, expiresIn: SignOptions['expiresIn'] = '1d') =>
  sign(payload, secret, { expiresIn });

export const verifyToken = <T>(token: string) =>
  verify(token, secret) as T;

