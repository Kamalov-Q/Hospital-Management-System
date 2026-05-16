import {
    BadRequestException,
    Injectable,
} from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';
import { AppointmentsQueries } from '../queries/appointments.queries';
import { CreateAppointmentDto } from '../dto/create-appointment.dto';
import { Appointment } from '../types/appointment.type';
import { DoctorSchedule } from 'src/modules/scheduling/types/scheduling.type';

@Injectable()
export class AppointmentsService {
    constructor(
        private readonly postgres: PostgresService,
    ) { }

    async createAppointment(
        patientId: string,
        dto: CreateAppointmentDto,
    ) {
        const client =
            this.postgres.getPool().connect();

        const connection = await client;

        try {
            await connection.query('BEGIN');

            // 1. Get slot
            const slotResult =
                await connection.query<DoctorSchedule>(
                    AppointmentsQueries.GET_SLOT,
                    [dto.slotId],
                );

            const slot = slotResult.rows[0];

            if (!slot) {
                throw new BadRequestException(
                    'Slot not found',
                );
            }

            if (slot.is_booked) {
                throw new BadRequestException(
                    'Slot already booked',
                );
            }

            // 2. Create appointment
            const appointmentResult =
                await connection.query<Appointment>(
                    AppointmentsQueries.CREATE_APPOINTMENT,
                    [
                        patientId,
                        dto.doctorId,
                        dto.slotId,
                        slot.start_time,
                        dto.reason,
                    ],
                );

            const appointment =
                appointmentResult.rows[0];

            // 3. Mark slot booked
            await connection.query(
                AppointmentsQueries.MARK_SLOT_BOOKED,
                [appointment.id, dto.slotId],
            );

            await connection.query('COMMIT');

            return appointment;
        } catch (err) {
            await connection.query('ROLLBACK');
            throw err;
        } finally {
            connection.release();
        }
    }

    async getPatientAppointments(patientId: string) {
        return this.postgres.query<Appointment>(
            AppointmentsQueries.GET_PATIENT_APPOINTMENTS,
            [patientId],
        );
    }

    async getDoctorAppointments(doctorId: string) {
        return this.postgres.query<Appointment>(
            AppointmentsQueries.GET_DOCTOR_APPOINTMENTS,
            [doctorId],
        );
    }
}