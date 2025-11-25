import type { IUser } from '../models/user.model';

type AuthenticatedUser = Partial<IUser> & { id: string };

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export {};

