export class Doctor {
    id: string;
    user_id: string;
    specialization: string;
    license_number: string;
    experience_years: number;
    consultation_fee: number;
    biography: string | null;
    is_available: boolean;
    created_at: Date;
    updated_at: Date;
}
