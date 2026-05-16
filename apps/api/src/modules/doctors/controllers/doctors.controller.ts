import {
    Body,
    Controller,
    Get,
    Param,
    Patch,
    Post,
    Query,
    UseGuards,
} from '@nestjs/common';


import { RolesGuard } from 'src/common/guards/roles.guard';

import { Roles } from 'src/common/decorators/roles.decorator';

import { CurrentUser } from 'src/common/decorators/current-user.decorator';

import { UserRole } from 'src/common/constants/roles';

import { CreateDoctorDto } from '../dto/create-doctor.dto';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { DoctorsService } from '../services/doctor.service';
import type { User } from 'src/modules/users/types/user.type';

@Controller('doctors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DoctorsController {
    constructor(
        private readonly doctorsService: DoctorsService,
    ) { }

    @Roles(UserRole.DOCTOR)
    @Post('profile')
    createDoctorProfile(
        @CurrentUser() user: User,

        @Body() dto: CreateDoctorDto,
    ) {
        return this.doctorsService.createDoctor(
            user.id,
            dto,
        );
    }

    @Roles(
        UserRole.ADMIN,
        UserRole.PATIENT,
        UserRole.RECEPTIONIST,
        UserRole.DOCTOR,
    )
    @Get()
    getAllDoctors() {
        return this.doctorsService.findAll();
    }

    @Roles(
        UserRole.ADMIN,
        UserRole.PATIENT,
        UserRole.RECEPTIONIST,
        UserRole.DOCTOR,
    )
    @Get('specialization/search')
    findBySpecialization(
        @Query('specialization')
        specialization: string,
    ) {
        return this.doctorsService.findBySpecialization(
            specialization,
        );
    }

    @Roles(
        UserRole.ADMIN,
        UserRole.PATIENT,
        UserRole.RECEPTIONIST,
        UserRole.DOCTOR,
    )
    @Get(':id')
    getDoctorById(@Param('id') id: string) {
        return this.doctorsService.findById(id);
    }

    @Roles(UserRole.DOCTOR)
    @Patch(':id/availability')
    updateAvailability(
        @Param('id') doctorId: string,

        @Body('isAvailable')
        isAvailable: boolean,
    ) {
        return this.doctorsService.updateAvailability(
            doctorId,
            isAvailable,
        );
    }
}