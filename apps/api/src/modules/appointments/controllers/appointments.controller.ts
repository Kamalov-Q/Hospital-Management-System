import {
    Body,
    Controller,
    Get,
    Post,
    UseGuards,
} from '@nestjs/common';


import { RolesGuard } from 'src/common/guards/roles.guard';

import { Roles } from 'src/common/decorators/roles.decorator';

import { CurrentUser } from 'src/common/decorators/current-user.decorator';

import { UserRole } from 'src/common/constants/roles';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { AppointmentsService } from '../services/appointments.service';
import { User } from 'src/modules/users/types/user.type';
import { CreateAppointmentDto } from '../dto/create-appointment.dto';

@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentsController {
    constructor(
        private readonly service: AppointmentsService,
    ) { }

    @Roles(UserRole.PATIENT)
    @Post()
    create(
        @CurrentUser() user: User,
        @Body() dto: CreateAppointmentDto,
    ) {
        return this.service.createAppointment(
            user.id,
            dto,
        );
    }

    @Roles(UserRole.PATIENT)
    @Get('me')
    myAppointments(@CurrentUser() user: User) {
        return this.service.getPatientAppointments(
            user.id,
        );
    }

    @Roles(UserRole.DOCTOR)
    @Get('doctor')
    doctorAppointments(@CurrentUser() user: User) {
        return this.service.getDoctorAppointments(
            user.id,
        );
    }
}