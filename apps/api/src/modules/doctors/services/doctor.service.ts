import {
    BadRequestException,
    Injectable,
} from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';

import { CreateDoctorDto } from '../dto/create-doctor.dto';
import { DoctorsQueries } from '../queries/doctor.queries';
import { Doctor } from '../types/doctor.type';

@Injectable()
export class DoctorsService {
    constructor(
        private readonly postgres: PostgresService,
    ) { }

    async createDoctor(
        userId: string,
        dto: CreateDoctorDto,
    ) {
        const existingDoctor =
            await this.postgres.query<Doctor>(
                DoctorsQueries.FIND_BY_USER_ID,
                [userId],
            );

        if (existingDoctor.length > 0) {
            throw new BadRequestException(
                'Doctor profile already exists',
            );
        }

        const doctors = await this.postgres.query<Doctor>(
            DoctorsQueries.CREATE_DOCTOR,
            [
                userId,
                dto.specialization,
                dto.licenseNumber,
                dto.experienceYears ?? 0,
                dto.consultationFee ?? 0,
                dto.biography ?? null,
                dto.isAvailable ?? true,
            ],
        );

        return doctors[0];
    }

    async findAll() {
        return this.postgres.query(
            DoctorsQueries.GET_ALL_DOCTORS,
        );
    }

    async findById(id: string) {
        const doctors = await this.postgres.query<Doctor>(
            DoctorsQueries.FIND_BY_ID,
            [id],
        );

        return doctors[0];
    }

    async findBySpecialization(
        specialization: string,
    ) {
        return this.postgres.query(
            DoctorsQueries.FIND_BY_SPECIALIZATION,
            [specialization],
        );
    }

    async updateAvailability(
        doctorId: string,
        isAvailable: boolean,
    ) {
        const doctors = await this.postgres.query<Doctor>(
            DoctorsQueries.UPDATE_AVAILABILITY,
            [isAvailable, doctorId],
        );

        return doctors[0];
    }
}