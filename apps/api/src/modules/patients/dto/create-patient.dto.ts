import {
    IsArray,
    IsDateString,
    IsOptional,
    IsString,
} from 'class-validator';

export class CreatePatientDto {
    @IsOptional()
    @IsString()
    phone?: string;

    @IsOptional()
    @IsDateString()
    dateOfBirth?: string;

    @IsOptional()
    @IsString()
    gender?: string;

    @IsOptional()
    @IsString()
    bloodType?: string;

    @IsOptional()
    @IsArray()
    allergies?: string[];

    @IsOptional()
    @IsArray()
    chronicConditions?: string[];

    @IsOptional()
    @IsString()
    emergencyContactName?: string;

    @IsOptional()
    @IsString()
    emergencyContactPhone?: string;

    @IsOptional()
    @IsString()
    address?: string;
}