import { Module } from '@nestjs/common';

import { DoctorsController } from './controllers/doctors.controller';
import { DoctorsService } from './services/doctor.service';


@Module({
    controllers: [DoctorsController],

    providers: [DoctorsService],
})
export class DoctorsModule { }