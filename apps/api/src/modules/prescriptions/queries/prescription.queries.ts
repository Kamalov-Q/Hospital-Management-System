export const PrescriptionQueries = {
    CREATE: `
    INSERT INTO prescriptions (
      medical_record_id,
      medicine_name,
      dosage,
      frequency,
      duration,
      route,
      instructions
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *
  `,

    GET_BY_RECORD: `
    SELECT *
    FROM prescriptions
    WHERE medical_record_id = $1
    ORDER BY created_at ASC
  `,

    DELETE: `
    UPDATE prescriptions
    SET is_active = false
    WHERE id = $1
    RETURNING *
  `,
};