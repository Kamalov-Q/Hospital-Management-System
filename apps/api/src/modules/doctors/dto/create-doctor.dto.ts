import {
    IsBoolean,
    IsNumber,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';

export class CreateDoctorDto {
    @IsString()
    specialization: string;

    @IsString()
    licenseNumber: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    experienceYears?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    consultationFee?: number;

    @IsOptional()
    @IsString()
    biography?: string;

    @IsOptional()
    @IsBoolean()
    isAvailable?: boolean;
}