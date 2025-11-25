import { model, ObjectId, Schema, Document } from 'mongoose';

export interface ITask extends Document {
  name: string;
  description?: string;
  color: string;
  status: 'todo' | 'in-progress' | 'done';
  dueDate?: Date;
  assignedTo?: ObjectId;
  createdBy: ObjectId;
  defaultAdmin: ObjectId;
  adminList: ObjectId[];
  spaceId: ObjectId;
  items?: Array<Record<string, any>>;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<ITask>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    color: {
      type: String,
      default: '#A8E6CF',
    },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done'],
      default: 'todo',
    },
    dueDate: {
      type: Date,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    defaultAdmin: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    adminList: {
      type: [Schema.Types.ObjectId],
      ref: 'User',
      default: [],
    },
    spaceId: {
      type: Schema.Types.ObjectId,
      ref: 'Space',
      required: true,
    },
    items: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  { timestamps: true },
);

const TaskModel = model<ITask>('Task', taskSchema);

export default TaskModel;

