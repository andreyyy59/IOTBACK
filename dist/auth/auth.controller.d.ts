import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(loginDto: any): Promise<{
        access_token: string;
        username: string;
    }>;
    register(registerDto: any): Promise<{
        message: string;
        userId: import("mongoose").Types.ObjectId;
    }>;
}
