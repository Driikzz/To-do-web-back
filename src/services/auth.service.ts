import { RegisterPayload, LoginPayload } from '../types/auth.types';
import UserService from './user.service';
import { signToken } from '../utils/jwt';
import { IUser } from '../models/user.model';

class AuthService {
  private buildAuthResponse(user: IUser) {
    const safeUser = UserService.toPublic(user);
    const token = signToken({ sub: safeUser.id });
    return { user: safeUser, token };
  }

  async register(payload: RegisterPayload) {
    try {
      const existing = await UserService.findByEmail(payload.email);
      if (existing) {
        throw new Error('Email déjà utilisé');
      }
      const user = await UserService.create(payload);
      return this.buildAuthResponse(user);
    } catch (error) {
      throw new Error("Erreur lors de l'inscription");
    }
  }

  async login(payload: LoginPayload) {
    try {
      const user = await UserService.findByEmail(payload.email);
      if (!user) {
        throw new Error('Identifiants invalides');
      }
      const isPasswordValid = await UserService.verifyPassword(user as IUser, payload.password);
      if (!isPasswordValid) {
        throw new Error('Identifiants invalides');
      }
      return this.buildAuthResponse(user as IUser);
    } catch (error) {
      throw new Error('Erreur lors de la connexion');
    }
  }
}

export default new AuthService();
