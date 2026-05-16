import {
    IsString,
    IsUUID,
    IsOptional,
} from 'class-validator';

export class CreatePrescriptionDto {
    @IsUUID()
    medicalRecordId: string;

    @IsString()
    medicineName: string;

    @IsOptional()
    @IsString()
    dosage?: string;

    @IsOptional()
    @IsString()
    frequency?: string;

    @IsOptional()
    @IsString()
    duration?: string;

    @IsOptional()
    @IsString()
    route?: string;

    @IsOptional()
    @IsString()
    instructions?: string;
}