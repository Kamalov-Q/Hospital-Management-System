import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';

import { UserRole } from 'src/common/constants/roles';

export class RegisterDto {
    @IsString()
    fullName: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsEnum(UserRole)
    role: UserRole;
}