import { Module } from '@nestjs/common';
import { PrescriptionsController } from './controllers/prescriptions.controller';
import { PrescriptionsService } from './services/prescriptions.service';


@Module({
    controllers: [PrescriptionsController],
    providers: [PrescriptionsService],
})
export class PrescriptionsModule { }