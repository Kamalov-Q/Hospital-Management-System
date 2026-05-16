export const UsersQueries = {
    CREATE_USER: `
    INSERT INTO users (
      email,
      password_hash,
      full_name,
      role
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `,

    FIND_BY_EMAIL: `
    SELECT *
    FROM users
    WHERE email = $1
  `,

    FIND_BY_ID: `
    SELECT *
    FROM users
    WHERE id = $1
  `,

    UPDATE_REFRESH_TOKEN: `
    UPDATE users
    SET refresh_token = $1
    WHERE id = $2
  `,
};