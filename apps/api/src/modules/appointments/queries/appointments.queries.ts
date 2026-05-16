export const AppointmentsQueries = {
    CREATE_APPOINTMENT: `
    INSERT INTO appointments (
      patient_id,
      doctor_id,
      slot_id,
      appointment_time,
      reason,
      status
    )
    VALUES ($1,$2,$3,$4,$5,'pending')
    RETURNING *
  `,

    GET_SLOT: `
    SELECT *
    FROM doctor_time_slots
    WHERE id = $1
  `,

    MARK_SLOT_BOOKED: `
    UPDATE doctor_time_slots
    SET is_booked = true,
        appointment_id = $1
    WHERE id = $2
  `,

    GET_PATIENT_APPOINTMENTS: `
    SELECT *
    FROM appointments
    WHERE patient_id = $1
    ORDER BY created_at DESC
  `,

    GET_DOCTOR_APPOINTMENTS: `
    SELECT *
    FROM appointments
    WHERE doctor_id = $1
    ORDER BY appointment_time ASC
  `,
};