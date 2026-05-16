export class DoctorQueue {
    id: string;
    doctor_id: string;
    patient_id: string;
    queue_number: number;
    status: string;
    created_at: Date;
    full_name?: string;
}
