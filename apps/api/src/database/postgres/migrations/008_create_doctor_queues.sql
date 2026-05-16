CREATE TABLE doctor_queues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_id UUID NOT NULL REFERENCES doctors(id),
    patient_id UUID NOT NULL REFERENCES patients(id),
    queue_number INT NOT NULL,
    status VARCHAR(50) DEFAULT 'waiting',
    -- waiting | called | completed | skipped
    created_at TIMESTAMP DEFAULT NOW()
);