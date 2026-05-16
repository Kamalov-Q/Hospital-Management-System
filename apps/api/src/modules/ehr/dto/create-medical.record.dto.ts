import {
    IsOptional,
    IsString,
    IsUUID,
} from 'class-validator';

export class CreateMedicalRecordDto {
    @IsUUID()
    appointmentId: string;

    @IsString()
    diagnosis: string;

    @IsOptional()
    @IsString()
    symptoms?: string;

    @IsOptional()
    @IsString()
    doctorNotes?: string;
}