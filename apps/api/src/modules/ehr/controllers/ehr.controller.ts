import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    UseGuards,
} from '@nestjs/common';


import { RolesGuard } from 'src/common/guards/roles.guard';

import { Roles } from 'src/common/decorators/roles.decorator';

import { CurrentUser } from 'src/common/decorators/current-user.decorator';

import { UserRole } from 'src/common/constants/roles';
import { EHRService } from '../services/ehr.service';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { User } from 'src/modules/users/types/user.type';
import { CreateMedicalRecordDto } from '../dto/create-medical.record.dto';

@Controller('ehr')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EHRController {
    constructor(
        private readonly ehrService: EHRService,
    ) { }

    @Roles(UserRole.DOCTOR)
    @Post()
    createRecord(
        @CurrentUser() user: User,
        @Body() dto: CreateMedicalRecordDto,
    ) {
        return this.ehrService.createRecord(
            user.id,
            dto,
        );
    }

    @Roles(UserRole.PATIENT)
    @Get('me')
    getMyRecords(@CurrentUser() user: User) {
        return this.ehrService.getPatientRecords(
            user.id,
        );
    }

    @Roles(UserRole.DOCTOR)
    @Get('doctor')
    getDoctorRecords(@CurrentUser() user: User) {
        return this.ehrService.getDoctorRecords(
            user.id,
        );
    }

    @Roles(
        UserRole.DOCTOR,
        UserRole.ADMIN,
        UserRole.PATIENT,
    )
    @Get(':id')
    getFullRecord(@Param('id') id: string) {
        return this.ehrService.getFullRecord(id);
    }
}