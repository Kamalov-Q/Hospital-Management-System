import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    Query,
    UseGuards,
} from '@nestjs/common';


import { RolesGuard } from 'src/common/guards/roles.guard';

import { Roles } from 'src/common/decorators/roles.decorator';

import { CurrentUser } from 'src/common/decorators/current-user.decorator';

import { UserRole } from 'src/common/constants/roles';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { User } from 'src/modules/users/types/user.type';
import { CreateScheduleDto } from '../dto/create-schedule.dto';
import { SchedulingService } from '../services/scheduling.service';

@Controller('schedules')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SchedulingController {
    constructor(
        private readonly schedulingService: SchedulingService,
    ) { }

    @Roles(UserRole.DOCTOR)
    @Post()
    createSchedule(
        @CurrentUser() user: User,
        @Body() dto: CreateScheduleDto,
    ) {
        return this.schedulingService.createSchedule(
            user.id,
            dto,
        );
    }

    @Roles(
        UserRole.DOCTOR,
        UserRole.ADMIN,
    )
    @Get('doctor/:doctorId')
    getDoctorSchedules(
        @Param('doctorId') doctorId: string,
    ) {
        return this.schedulingService.getDoctorSchedules(
            doctorId,
        );
    }

    @Roles(
        UserRole.DOCTOR,
        UserRole.PATIENT,
    )
    @Get('slots')
    generateSlots(
        @Query('doctorId') doctorId: string,
        @Query('date') date: string,
    ) {
        return this.schedulingService.generateSlotsForDay(
            doctorId,
            new Date(date),
        );
    }
}