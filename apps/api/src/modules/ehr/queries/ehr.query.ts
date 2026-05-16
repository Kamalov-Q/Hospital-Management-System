export const EHRQueries = {
    CREATE_RECORD: `
    INSERT INTO medical_records (
      patient_id,
      doctor_id,
      appointment_id,
      diagnosis,
      symptoms,
      doctor_notes
    )
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *
  `,

    GET_BY_PATIENT: `
    SELECT *
    FROM medical_records
    WHERE patient_id = $1
    ORDER BY record_date DESC
  `,

    GET_BY_DOCTOR: `
    SELECT *
    FROM medical_records
    WHERE doctor_id = $1
    ORDER BY record_date DESC
  `,

    GET_FULL_RECORD: `
    SELECT
      mr.*,
      p.full_name AS patient_name,
      d.specialization
    FROM medical_records mr
    JOIN patients pa ON pa.id = mr.patient_id
    JOIN users p ON p.id = pa.user_id
    JOIN doctors d ON d.id = mr.doctor_id
    WHERE mr.id = $1
  `,
};