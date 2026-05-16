export class Prescription {
    id: string;
    medical_record_id: string;
    medicine_name: string;
    dosage: string | null;
    frequency: string | null;
    duration: string | null;
    route: string | null;
    instructions: string | null;
    is_active: boolean;
    created_at: Date;
}
