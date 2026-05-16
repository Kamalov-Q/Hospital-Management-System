export const DoctorsQueries = {
    CREATE_DOCTOR: `
    INSERT INTO doctors (
      user_id,
      specialization,
      license_number,
      experience_years,
      consultation_fee,
      biography,
      is_available
    )
    VALUES (
      $1, $2, $3, $4, $5, $6, $7
    )
    RETURNING *
  `,

    FIND_BY_ID: `
    SELECT *
    FROM doctors
    WHERE id = $1
  `,

    FIND_BY_USER_ID: `
    SELECT *
    FROM doctors
    WHERE user_id = $1
  `,

    GET_ALL_DOCTORS: `
    SELECT
      d.*,
      u.full_name,
      u.email
    FROM doctors d
    INNER JOIN users u
      ON d.user_id = u.id
    ORDER BY d.created_at DESC
  `,

    FIND_BY_SPECIALIZATION: `
    SELECT
      d.*,
      u.full_name,
      u.email
    FROM doctors d
    INNER JOIN users u
      ON d.user_id = u.id
    WHERE LOWER(d.specialization) = LOWER($1)
      AND d.is_available = true
  `,

    UPDATE_AVAILABILITY: `
    UPDATE doctors
    SET is_available = $1,
        updated_at = NOW()
    WHERE id = $2
    RETURNING *
  `,
};