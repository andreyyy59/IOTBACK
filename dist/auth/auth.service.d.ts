import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(username: string, password: string, email: string): Promise<{
        message: string;
        userId: import("mongoose").Types.ObjectId;
    }>;
    login(username: string, pass: string): Promise<{
        access_token: string;
        username: string;
    }>;
}
