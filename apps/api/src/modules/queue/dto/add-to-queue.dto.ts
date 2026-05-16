import { IsUUID } from 'class-validator';

export class AddToQueueDto {
    @IsUUID()
    doctorId: string;

    @IsUUID()
    patientId: string;
}
