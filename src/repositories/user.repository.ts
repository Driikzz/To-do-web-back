import UserModel, { IUser } from '../models/user.model';

class UserRepository {
  create(data: Pick<IUser, 'email' | 'password' | 'firstname' | 'lastname'>) {
    return UserModel.create(data);
  }

  findByEmail(email: string) {
    return UserModel.findOne({ email });
  }

  findById(id: string) {
    return UserModel.findById(id);
  }

  searchByQuery(emailRegex: RegExp, nameRegex: RegExp, limit: number) {
    return UserModel.find({
      $or: [
        { email: emailRegex },
        { firstname: nameRegex },
        { lastname: nameRegex },
      ],
    })
      .limit(limit)
      .select('firstname lastname email');
  }
}

export default new UserRepository();

