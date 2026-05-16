import {
    IsInt,
    IsNumber,
    IsString,
    Max,
    Min,
} from 'class-validator';

export class CreateScheduleDto {
    @IsInt()
    @Min(0)
    @Max(6)
    dayOfWeek: number;

    @IsString()
    startTime: string; // "09:00"

    @IsString()
    endTime: string; // "17:00"

    @IsNumber()
    @Min(5)
    slotDurationMinutes: number;
}