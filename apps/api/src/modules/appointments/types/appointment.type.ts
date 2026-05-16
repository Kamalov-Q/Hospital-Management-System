export class Appointment {
    id: string;
    patient_id: string;
    doctor_id: string;
    slot_id: string;
    appointment_time: Date;
    status: string;
    reason: string | null;
    created_at: Date;
    updated_at: Date;
}
