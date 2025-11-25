import { model, ObjectId, Schema } from "mongoose";

export interface ISpace extends Document {
    name: string;
    maxUsers: number;
    adminList: ObjectId[];
    description: string;
    usersList: ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const spaceSchema = new Schema<ISpace>({
    name: {
        type: String,
        required: true,
    },
    maxUsers: {
        type: Number,
        required: true,
    },
    adminList: {
        type: [Schema.Types.ObjectId],
        ref: 'User',
    },
    description: {
        type: String,
        required: true,
    },
    usersList: {
        type: [Schema.Types.ObjectId],
        ref: 'User',
    },
}, { timestamps: true });

const SpaceModel = model<ISpace>('Space', spaceSchema);

export default SpaceModel;