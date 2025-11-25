import { Schema, model, Document, ObjectId } from 'mongoose';

export interface IUser extends Document {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
  spaceList: ObjectId[];
}

const userSchema = new Schema<IUser>(
  {
    firstname: {
      type: String,
      trim: true,
      required: true,
    },
    lastname: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    spaceList: {
      type: [Schema.Types.ObjectId],
      ref: 'Space',
      default: [],
    },
  },
  { timestamps: true },
);

const UserModel = model<IUser>('User', userSchema);

export default UserModel;

