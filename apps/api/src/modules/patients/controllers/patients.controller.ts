import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    UseGuards,
} from '@nestjs/common';

import { PatientsService } from '../services/patients.service';


import { RolesGuard } from 'src/common/guards/roles.guard';

import { Roles } from 'src/common/decorators/roles.decorator';

import { CurrentUser } from 'src/common/decorators/current-user.decorator';

import { UserRole } from 'src/common/constants/roles';

import { CreatePatientDto } from '../dto/create-patient.dto';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { User } from 'src/modules/users/types/user.type';

@Controller('patients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatientsController {
    constructor(
        private readonly patientsService: PatientsService,
    ) { }

    @Roles(UserRole.PATIENT)
    @Post('profile')
    createProfile(
        @CurrentUser() user: User,

        @Body() dto: CreatePatientDto,
    ) {
        return this.patientsService.createPatient(
            user.id,
            dto,
        );
    }

    @Roles(
        UserRole.ADMIN,
        UserRole.DOCTOR,
        UserRole.RECEPTIONIST,
    )
    @Get()
    getAllPatients() {
        return this.patientsService.findAll();
    }

    @Roles(
        UserRole.ADMIN,
        UserRole.DOCTOR,
        UserRole.PATIENT,
    )
    @Get(':id')
    getPatientById(@Param('id') id: string) {
        return this.patientsService.findById(id);
    }

    @Roles(UserRole.PATIENT)
    @Get('me/profile')
    myProfile(@CurrentUser() user: User) {
        return this.patientsService.findByUserId(
            user.id,
        );
    }
}