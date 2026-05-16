export class DoctorSchedule {
    id: string;
    doctor_id: string;
    day_of_week: number;
    start_time: string;
    end_time: string;
    slot_duration_minutes: number;
    is_active: boolean;
    is_booked?: boolean;
    created_at: Date;
}
