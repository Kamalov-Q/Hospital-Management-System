import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
    @Get()
    check() {
        return {
            success: true,
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
        };
    }
}