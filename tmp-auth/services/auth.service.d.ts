import { RegisterPayload, LoginPayload } from '../types/auth.types';
declare class AuthService {
    register(payload: RegisterPayload): Promise<import("mongoose").Document<unknown, {}, import("../models/user.model").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../models/user.model").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    login(payload: LoginPayload): Promise<import("mongoose").Document<unknown, {}, import("../models/user.model").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../models/user.model").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
declare const _default: AuthService;
export default _default;
