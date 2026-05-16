import { Injectable } from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';

import { UsersQueries } from '../queries/users.queries';
import { User } from '../types/user.type';

@Injectable()
export class UsersService {
    constructor(private readonly postgres: PostgresService) { }

    async createUser(data: {
        email: string;
        passwordHash: string;
        fullName: string;
        role: string;
        isActive: boolean;
    }) {
        const users = await this.postgres.query<User>(
            UsersQueries.CREATE_USER,
            [
                data.email,
                data.passwordHash,
                data.fullName,
                data.role,
                data.isActive,
            ],
        );

        return users[0];
    }

    async findByEmail(email: string) {
        const users = await this.postgres.query<User>(
            UsersQueries.FIND_BY_EMAIL,
            [email],
        );

        return users[0];
    }

    async findById(id: string) {
        const users = await this.postgres.query<User>(
            UsersQueries.FIND_BY_ID,
            [id],
        );

        return users[0];
    }

    async updateRefreshToken(
        userId: string,
        refreshToken: string | null,
    ) {
        await this.postgres.query<User>(
            UsersQueries.UPDATE_REFRESH_TOKEN,
            [refreshToken, userId],
        );
    }
}