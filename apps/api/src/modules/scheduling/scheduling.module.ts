import { Module } from '@nestjs/common';
import { SchedulingController } from './controllers/scheduling.controller';
import { SchedulingService } from './services/scheduling.service';


@Module({
    controllers: [SchedulingController],
    providers: [SchedulingService],
})
export class SchedulingModule { }