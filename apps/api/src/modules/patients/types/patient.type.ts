export class Patient {
    id: string;
    user_id: string;
    phone: string | null;
    date_of_birth: Date | null;
    gender: string | null;
    blood_type: string | null;
    allergies: any;
    chronic_conditions: any;
    emergency_contact_name: string | null;
    emergency_contact_phone: string | null;
    address: string | null;
    created_at: Date;
    updated_at: Date;
}
