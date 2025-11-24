import UserModel, { IUser } from '../models/user.model';

class UserRepository {
  create(data: Pick<IUser, 'email' | 'password' | 'firstname' | 'lastname'>) {
    return UserModel.create(data);
  }

  findByEmail(email: string) {
    return UserModel.findOne({ email });
  }
}

export default new UserRepository();

