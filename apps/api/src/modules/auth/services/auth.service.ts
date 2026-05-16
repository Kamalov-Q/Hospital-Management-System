import {
    BadRequestException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

import * as bcrypt from 'bcrypt';

import { ConfigService } from '@nestjs/config';

import { UsersService } from 'src/modules/users/services/users.service';

import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import { User } from 'src/modules/users/types/user.type';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,

        private readonly jwtService: JwtService,

        private readonly configService: ConfigService,
    ) { }

    async register(dto: RegisterDto) {
        const existingUser = await this.usersService.findByEmail(
            dto.email,
        );

        if (existingUser) {
            throw new BadRequestException(
                'Email already exists',
            );
        }

        const passwordHash = await bcrypt.hash(
            dto.password,
            10,
        );

        const user = await this.usersService.createUser({
            email: dto.email,
            passwordHash,
            fullName: dto.fullName,
            role: dto.role,
            isActive: true,
        });

        return this.generateTokens(user);
    }

    async login(dto: LoginDto) {
        const user = await this.usersService.findByEmail(
            dto.email,
        );

        if (!user) {
            throw new UnauthorizedException(
                'Invalid credentials',
            );
        }

        const passwordMatches = await bcrypt.compare(
            dto.password,
            user.password_hash,
        );

        if (!passwordMatches) {
            throw new UnauthorizedException(
                'Invalid credentials',
            );
        }

        if (!user.is_active) {
            throw new UnauthorizedException(
                'Account is deactivated',
            );
        }

        return this.generateTokens(user);
    }

    async refresh(userId: string, refreshToken: string) {
        const user = await this.usersService.findById(userId);

        if (!user || user.refresh_token !== refreshToken) {
            throw new UnauthorizedException();
        }

        return this.generateTokens(user);
    }

    async logout(userId: string) {
        await this.usersService.updateRefreshToken(
            userId,
            null,
        );

        return {
            success: true,
        };
    }

    private async generateTokens(user: User) {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };

        const accessToken = await this.jwtService.signAsync(
            payload,
            {
                secret: this.configService.get(
                    'JWT_ACCESS_SECRET',
                ),

                expiresIn: '15m',
            },
        );

        const refreshToken = await this.jwtService.signAsync(
            payload,
            {
                secret: this.configService.get(
                    'JWT_REFRESH_SECRET',
                ),

                expiresIn: '7d',
            },
        );

        await this.usersService.updateRefreshToken(
            user.id,
            refreshToken,
        );

        return {
            accessToken,
            refreshToken,
        };
    }
}