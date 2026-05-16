import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { HealthModule } from './modules/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PostgresModule } from './database/postgres/postgres.module';
import { RedisModule } from './redis/redis.module';
import { PatientsModule } from './modules/patients/patients.module';
import { DoctorsModule } from './modules/doctors/doctors.module';
import { SchedulingModule } from './modules/scheduling/scheduling.module';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { EHRModule } from './modules/ehr/ehr.module';
import { PrescriptionsModule } from './modules/prescriptions/prescriptions.module';
import { QueueModule } from './modules/queue/queue.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', join(process.cwd(), '../../.env')],
    }),
    PostgresModule,
    RedisModule,
    HealthModule,
    AuthModule,
    UsersModule,
    PatientsModule,
    DoctorsModule,
    SchedulingModule,
    AppointmentsModule,
    EHRModule,
    PrescriptionsModule,
    QueueModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }

