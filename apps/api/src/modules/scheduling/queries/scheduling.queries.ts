export const SchedulingQueries = {
    CREATE_SCHEDULE: `
    INSERT INTO doctor_schedules (
      doctor_id,
      day_of_week,
      start_time,
      end_time,
      slot_duration_minutes
    )
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *
  `,

    GET_SCHEDULES_BY_DOCTOR: `
    SELECT *
    FROM doctor_schedules
    WHERE doctor_id = $1
    ORDER BY day_of_week ASC
  `,

    GET_TODAY_SCHEDULE: `
    SELECT *
    FROM doctor_schedules
    WHERE doctor_id = $1
    AND day_of_week = $2
    AND is_active = true
  `,
};