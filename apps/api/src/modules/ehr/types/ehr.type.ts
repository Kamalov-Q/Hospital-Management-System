export class MedicalRecord {
    id: string;
    patient_id: string;
    doctor_id: string;
    appointment_id: string | null;
    diagnosis: string | null;
    symptoms: string | null;
    doctor_notes: string | null;
    record_date: Date;
    created_at: Date;
    updated_at: Date;
}
