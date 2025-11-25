import { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../utils/jwt';
import UserService from '../services/user.service';

const getBearerToken = (header?: string) => {
  if (!header) return null;
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return null;
  return token;
};

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = getBearerToken(req.headers.authorization);
    if (!token) {
      return res.status(401).json({ message: 'Token manquant' });
    }

    const payload = verifyToken<{ sub: string }>(token);
    if (!payload?.sub) {
      return res.status(401).json({ message: 'Token invalide' });
    }

    const user = await UserService.findById(payload.sub);
    if (!user) {
      return res.status(401).json({ message: 'Utilisateur introuvable' });
    }

    const authUser = {
      ...user.toObject(),
      id: user._id.toString(),
    };
    req.user = authUser;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token invalide' });
  }
};

