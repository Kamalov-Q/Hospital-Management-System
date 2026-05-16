import {
    BadRequestException,
    Injectable,
} from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';
import { EHRQueries } from '../queries/ehr.query';
import { CreateMedicalRecordDto } from '../dto/create-medical.record.dto';
import { MedicalRecord } from '../types/ehr.type';
import { Appointment } from 'src/modules/appointments/types/appointment.type';

@Injectable()
export class EHRService {
    constructor(
        private readonly postgres: PostgresService,
    ) { }

    async createRecord(
        doctorId: string,
        dto: CreateMedicalRecordDto,
    ) {
        // 1. Check if record already exists
        const existing =
            await this.postgres.query<MedicalRecord>(
                `SELECT * FROM medical_records WHERE appointment_id = $1`,
                [dto.appointmentId],
            );

        if (existing.length > 0) {
            throw new BadRequestException(
                'Medical record already exists for this appointment',
            );
        }

        // 2. Get appointment info
        const appointment =
            await this.postgres.query<Appointment>(
                `SELECT * FROM appointments WHERE id = $1`,
                [dto.appointmentId],
            );

        if (!appointment[0]) {
            throw new BadRequestException(
                'Appointment not found',
            );
        }

        // 3. Create record
        const record =
            await this.postgres.query<MedicalRecord>(
                EHRQueries.CREATE_RECORD,
                [
                    appointment[0].patient_id,
                    doctorId,
                    dto.appointmentId,
                    dto.diagnosis,
                    dto.symptoms ?? null,
                    dto.doctorNotes ?? null,
                ],
            );

        return record[0];
    }

    async getPatientRecords(patientId: string) {
        return this.postgres.query<MedicalRecord>(
            EHRQueries.GET_BY_PATIENT,
            [patientId],
        );
    }

    async getDoctorRecords(doctorId: string) {
        return this.postgres.query<MedicalRecord>(
            EHRQueries.GET_BY_DOCTOR,
            [doctorId],
        );
    }

    async getFullRecord(id: string) {
        const result =
            await this.postgres.query<MedicalRecord>(
                EHRQueries.GET_FULL_RECORD,
                [id],
            );

        return result[0];
    }
}