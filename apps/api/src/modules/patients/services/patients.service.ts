import {
    BadRequestException,
    Injectable,
} from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';

import { PatientsQueries } from '../queries/patients.queries';

import { CreatePatientDto } from '../dto/create-patient.dto';
import { Patient } from '../types/patient.type';

@Injectable()
export class PatientsService {
    constructor(
        private readonly postgres: PostgresService,
    ) { }

    async createPatient(
        userId: string,
        dto: CreatePatientDto,
    ) {
        const existingPatient =
            await this.postgres.query<Patient>(
                PatientsQueries.FIND_BY_USER_ID,
                [userId],
            );

        if (existingPatient.length > 0) {
            throw new BadRequestException(
                'Patient profile already exists',
            );
        }

        const patients = await this.postgres.query<Patient>(
            PatientsQueries.CREATE_PATIENT,
            [
                userId,
                dto.phone ?? null,
                dto.dateOfBirth ?? null,
                dto.gender ?? null,
                dto.bloodType ?? null,
                JSON.stringify(dto.allergies ?? []),
                JSON.stringify(
                    dto.chronicConditions ?? [],
                ),
                dto.emergencyContactName ?? null,
                dto.emergencyContactPhone ?? null,
                dto.address ?? null,
            ],
        );

        return patients[0];
    }

    async findByUserId(userId: string) {
        const patients = await this.postgres.query<Patient>(
            PatientsQueries.FIND_BY_USER_ID,
            [userId],
        );

        return patients[0];
    }

    async findAll() {
        return this.postgres.query(
            PatientsQueries.GET_ALL_PATIENTS,
        );
    }

    async findById(id: string) {
        const patients = await this.postgres.query<Patient>(
            PatientsQueries.FIND_BY_ID,
            [id],
        );

        return patients[0];
    }
}