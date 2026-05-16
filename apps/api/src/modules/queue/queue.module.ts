import { Module } from '@nestjs/common';
import { QueueController } from './controllers/queu.controller';
import { QueueGateway } from './gateways/queue.gateway';
import { QueueService } from './services/queue.service';


@Module({
    controllers: [QueueController],
    providers: [QueueService, QueueGateway],
})
export class QueueModule { }