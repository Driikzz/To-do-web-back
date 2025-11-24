import bcrypt from 'bcryptjs';
import { IUser } from '../models/user.model';
import UserRepository from '../repositories/user.repository';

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

  async verifyPassword(user: IUser, candidate: string) {
    return bcrypt.compare(candidate, user.password);
  }

  toPublic(user: IUser) {
    const { _id, email, firstname, lastname, createdAt, updatedAt } = user;
    return {
      id: _id.toHexString(),
      email,
      firstname,
      lastname,
      createdAt,
      updatedAt,
    };
  }
}

export default new UserService();