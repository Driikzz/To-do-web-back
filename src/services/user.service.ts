import bcrypt from 'bcryptjs';
import { IUser } from '../models/user.model';
import UserRepository from '../repositories/user.repository';

const DEFAULT_SEARCH_LIMIT = 8;

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

class UserService {
  async create(data: Pick<IUser, 'email' | 'password' | 'firstname' | 'lastname'>) {
    try {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      return UserRepository.create({
        email: data.email,
        password: hashedPassword,
        firstname: data.firstname,
        lastname: data.lastname,
      });
    } catch (error) {
      throw new Error("Erreur lors de la création de l'utilisateur");
    }
  }

  async findByEmail(email: string) {
    try {
      return await UserRepository.findByEmail(email);
    } catch (error) {
      throw new Error("Erreur lors de la recherche de l'utilisateur");
    }
  }

  async findById(id: string) {
    try {
      return await UserRepository.findById(id);
    } catch (error) {
      throw new Error("Erreur lors de la récupération de l'utilisateur");
    }
  }

  async getPublicById(id: string) {
    const user = await this.findById(id);
    return user ? this.toPublic(user) : null;
  }

  async searchUsers(query: string, limit = DEFAULT_SEARCH_LIMIT) {
    try {
      const trimmed = query.trim();
      if (!trimmed) {
        return [];
      }
      const escaped = escapeRegex(trimmed);
      const emailRegex = new RegExp(`^${escaped}`, 'i');
      const nameRegex = new RegExp(escaped, 'i');

      const users = await UserRepository.searchByQuery(emailRegex, nameRegex, limit);
      return users.map((user) => ({
        id: user._id.toString(),
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
      }));
    } catch (error) {
      throw new Error('Erreur lors de la recherche des utilisateurs');
    }
  }

  async verifyPassword(user: IUser, candidate: string) {
    return bcrypt.compare(candidate, user.password);
  }

  toPublic(user: IUser) {
    const { _id, email, firstname, lastname, createdAt, updatedAt } = user;
    return {
      id: typeof _id === 'string' ? _id : _id.toString(),
      email,
      firstname,
      lastname,
      createdAt,
      updatedAt,
    };
  }
  
}

export default new UserService();