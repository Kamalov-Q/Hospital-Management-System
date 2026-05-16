import { Injectable } from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';
import { SchedulingQueries } from '../queries/scheduling.queries';
import { generateTimeSlots } from '../utils/generate-slots.util';
import { CreateScheduleDto } from '../dto/create-schedule.dto';
import { DoctorSchedule } from '../types/scheduling.type';

@Injectable()
export class SchedulingService {
    constructor(
        private readonly postgres: PostgresService,
    ) { }

    async createSchedule(
        doctorId: string,
        dto: CreateScheduleDto,
    ) {
        const schedules =
            await this.postgres.query<DoctorSchedule>(
                SchedulingQueries.CREATE_SCHEDULE,
                [
                    doctorId,
                    dto.dayOfWeek,
                    dto.startTime,
                    dto.endTime,
                    dto.slotDurationMinutes,
                ],
            );

        return schedules[0];
    }

    async getDoctorSchedules(doctorId: string) {
        return this.postgres.query(
            SchedulingQueries.GET_SCHEDULES_BY_DOCTOR,
            [doctorId],
        );
    }

    async generateSlotsForDay(
        doctorId: string,
        date: Date,
    ) {
        const dayOfWeek = date.getDay();

        const schedules =
            await this.postgres.query<DoctorSchedule>(
                SchedulingQueries.GET_TODAY_SCHEDULE,
                [doctorId, dayOfWeek],
            );

        const allSlots: { start: Date; end: Date }[] = [];

        for (const schedule of schedules) {
            const slots = generateTimeSlots(
                schedule.start_time,
                schedule.end_time,
                schedule.slot_duration_minutes,
                date,
            );

            allSlots.push(...slots);
        }

        return allSlots;
    }
}