import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    UseGuards,
} from '@nestjs/common';

import { RolesGuard } from 'src/common/guards/roles.guard';

import { Roles } from 'src/common/decorators/roles.decorator';

import { UserRole } from 'src/common/constants/roles';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { PrescriptionsService } from '../services/prescriptions.service';
import { CreatePrescriptionDto } from '../dto/create-prescription.dto';

@Controller('prescriptions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PrescriptionsController {
    constructor(
        private readonly service: PrescriptionsService,
    ) { }

    @Roles(UserRole.DOCTOR)
    @Post()
    create(@Body() dto: CreatePrescriptionDto) {
        return this.service.createPrescription(dto);
    }

    @Roles(
        UserRole.DOCTOR,
        UserRole.PATIENT,
        UserRole.ADMIN,
    )
    @Get('record/:id')
    getByRecord(@Param('id') id: string) {
        return this.service.getByRecord(id);
    }

    @Roles(UserRole.DOCTOR)
    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.service.deletePrescription(id);
    }
}