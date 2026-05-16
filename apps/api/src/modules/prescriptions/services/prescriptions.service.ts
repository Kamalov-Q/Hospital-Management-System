import {
    BadRequestException,
    Injectable,
} from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';
import { PrescriptionQueries } from '../queries/prescription.queries';
import { CreatePrescriptionDto } from '../dto/create-prescription.dto';
import { Prescription } from '../types/prescription.type';
import { MedicalRecord } from 'src/modules/ehr/types/ehr.type';

@Injectable()
export class PrescriptionsService {
    constructor(
        private readonly postgres: PostgresService,
    ) { }

    async createPrescription(dto: CreatePrescriptionDto) {
        // 1. Validate medical record exists
        const record =
            await this.postgres.query<MedicalRecord>(
                `SELECT * FROM medical_records WHERE id = $1`,
                [dto.medicalRecordId],
            );

        if (!record[0]) {
            throw new BadRequestException(
                'Medical record not found',
            );
        }

        // 2. Insert prescription
        const result =
            await this.postgres.query<Prescription>(
                PrescriptionQueries.CREATE,
                [
                    dto.medicalRecordId,
                    dto.medicineName,
                    dto.dosage ?? null,
                    dto.frequency ?? null,
                    dto.duration ?? null,
                    dto.route ?? null,
                    dto.instructions ?? null,
                ],
            );

        return result[0];
    }

    async getByRecord(recordId: string) {
        return this.postgres.query<Prescription>(
            PrescriptionQueries.GET_BY_RECORD,
            [recordId],
        );
    }

    async deletePrescription(id: string) {
        return this.postgres.query<Prescription>(
            PrescriptionQueries.DELETE,
            [id],
        );
    }
}