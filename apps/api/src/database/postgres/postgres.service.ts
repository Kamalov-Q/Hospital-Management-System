import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

@Injectable()
export class PostgresService implements OnModuleDestroy {
    private pool: Pool;

    constructor(private configService: ConfigService) {
        this.pool = new Pool({
            host: this.configService.get('DB_HOST'),
            port: this.configService.get<number>('DB_PORT'),
            user: this.configService.get('DB_USER'),
            password: this.configService.get('DB_PASSWORD'),
            database: this.configService.get('DB_NAME'),
            max: 20,
        });
    }

    async query<T>(sql: string, params?: unknown[]): Promise<T[]> {
        const result = await this.pool.query(sql, params);
        return result.rows;
    }

    getPool() {
        return this.pool;
    }

    async onModuleDestroy() {
        await this.pool.end();
    }
}