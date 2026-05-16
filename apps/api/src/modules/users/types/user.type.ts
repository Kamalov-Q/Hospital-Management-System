export class User {
    id: string;
    email: string;
    password_hash: string;
    full_name: string;
    role: string;
    is_active: boolean;
    refresh_token: string | null;
    created_at: Date;
    updated_at: Date;
}
