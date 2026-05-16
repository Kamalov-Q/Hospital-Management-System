export const PatientsQueries = {
    CREATE_PATIENT: `
    INSERT INTO patients (
      user_id,
      phone,
      date_of_birth,
      gender,
      blood_type,
      allergies,
      chronic_conditions,
      emergency_contact_name,
      emergency_contact_phone,
      address
    )
    VALUES (
      $1, $2, $3, $4, $5,
      $6, $7, $8, $9, $10
    )
    RETURNING *
  `,

    FIND_BY_USER_ID: `
    SELECT *
    FROM patients
    WHERE user_id = $1
  `,

    FIND_BY_ID: `
    SELECT *
    FROM patients
    WHERE id = $1
  `,

    GET_ALL_PATIENTS: `
    SELECT
      p.*,
      u.full_name,
      u.email
    FROM patients p
    INNER JOIN users u
      ON p.user_id = u.id
    ORDER BY p.created_at DESC
  `,
};