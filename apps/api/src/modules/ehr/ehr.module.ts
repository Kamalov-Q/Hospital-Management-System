import { Module } from '@nestjs/common';
import { EHRController } from './controllers/ehr.controller';
import { EHRService } from './services/ehr.service';


@Module({
    controllers: [EHRController],
    providers: [EHRService],
})
export class EHRModule { }