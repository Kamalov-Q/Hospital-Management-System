import {
    Injectable,
} from '@nestjs/common';

import { PostgresService } from 'src/database/postgres/postgres.service';

import { RedisService } from 'src/redis/redis.service';
import { DoctorQueue } from '../types/queue.type';

@Injectable()
export class QueueService {
    constructor(
        private readonly postgres: PostgresService,
        private readonly redis: RedisService,
    ) { }

    private getKey(doctorId: string, date: string) {
        return `queue:doctor:${doctorId}:date:${date}`;
    }

    async generateQueueNumber(doctorId: string, patientId: string) {
        const date = new Date().toISOString().split('T')[0];

        const key = this.getKey(doctorId, date);

        // 1. Atomic increment
        const queueNumber = await this.redis.incr(key);

        // 2. Store in PostgreSQL
        const result = await this.postgres.query<DoctorQueue>(
            `
      INSERT INTO doctor_queues (
        doctor_id,
        patient_id,
        queue_number
      )
      VALUES ($1,$2,$3)
      RETURNING *
      `,
            [doctorId, patientId, queueNumber],
        );

        return result[0];
    }

    async getQueueByDoctor(doctorId: string) {
        return this.postgres.query<DoctorQueue>(
            `
      SELECT q.*, u.full_name
      FROM doctor_queues q
      JOIN patients p ON p.id = q.patient_id
      JOIN users u ON u.id = p.user_id
      WHERE q.doctor_id = $1
      ORDER BY q.queue_number ASC
      `,
            [doctorId],
        );
    }

    async nextPatient(doctorId: string) {
        const result = await this.postgres.query<DoctorQueue>(
            `
      UPDATE doctor_queues
      SET status = 'called'
      WHERE id = (
        SELECT id
        FROM doctor_queues
        WHERE doctor_id = $1 AND status = 'waiting'
        ORDER BY queue_number ASC
        LIMIT 1
      )
      RETURNING *
      `,
            [doctorId],
        );

        return result[0];
    }
}