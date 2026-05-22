import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<User>);
    create(username: string, passwordHash: string, email: string): Promise<User>;
    findOne(username: string): Promise<User | null>;
}
