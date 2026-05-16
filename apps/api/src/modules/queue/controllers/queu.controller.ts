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
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { QueueService } from '../services/queue.service';
import { QueueGateway } from '../gateways/queue.gateway';
import { AddToQueueDto } from '../dto/add-to-queue.dto';

@Controller('queue')
@UseGuards(JwtAuthGuard, RolesGuard)
export class QueueController {
    constructor(
        private readonly queueService: QueueService,
        private readonly gateway: QueueGateway,
    ) { }

    @Roles(UserRole.RECEPTIONIST)
    @Post('add')
    async addToQueue(@Body() dto: AddToQueueDto) {
        const result =
            await this.queueService.generateQueueNumber(
                dto.doctorId,
                dto.patientId,
            );

        this.gateway.emitQueueUpdate(
            dto.doctorId,
            result,
        );

        return result;
    }

    @Roles(UserRole.DOCTOR)
    @Get('doctor/:id')
    getQueue(@Param('id') id: string) {
        return this.queueService.getQueueByDoctor(
            id,
        );
    }

    @Roles(UserRole.DOCTOR)
    @Post('next/:doctorId')
    async next(@Param('doctorId') doctorId: string) {
        const result =
            await this.queueService.nextPatient(
                doctorId,
            );

        if (result) {
            this.gateway.emitQueueUpdate(
                doctorId,
                result,
            );

            this.gateway.emitPatientCalled(
                result.patient_id,
                result,
            );
        }

        return result;
    }
}