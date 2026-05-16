import { UserRole } from 'src/common/constants/roles';

export interface JwtPayload {
    sub: string;
    email: string;
    role: UserRole;
}