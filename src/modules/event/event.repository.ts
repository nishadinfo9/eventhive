import pool from "../../config/db";
import type { EventInput, EventResponse } from "./event.type";

const create = async (payload: EventInput) => {
  console.log(payload);
  const result = await pool.query(
    `
        INSERT INTO events(title, description, price, category, event_date, location, total_seats, available_seats, organizer_id)
        VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
        `,
    [
      payload.title,
      payload.description,
      payload.price,
      payload.category,
      payload.event_date,
      payload.location,
      payload.total_seats,
      payload.available_seats,
      payload.organizer_id,
    ],
  );
  return result.rows[0] ?? null;
};

const findAll = async () => {
  return (await pool.query(`SELECT * FROM events `)).rows;
};

const singleEvent = async (eventId: number): Promise<EventResponse> => {
  return (
    await pool.query(
      ` SELECT
        events.id,
        events.title,
        events.description,
        events.category,
        events.event_date,
        events.location,
        events.total_seats,
        events.available_seats,
        events.price,
        events.organizer_id,

        JSON_BUILD_OBJECT(
          'id', users.id,
          'name', users.name,
          'email', users.email
        ) AS organizer,
         events.created_at,
         events.updated_at

      FROM events 
      INNER JOIN users ON events.organizer_id = users.id WHERE events.id = $1`,
      [eventId],
    )
  ).rows[0];
};

const findUserById = async (userId: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [
    userId,
  ]);
  return result.rows[0] ?? null;
};

const update = async (eventId: number, payload: EventInput) => {
  const result = await pool.query(
    `
    UPDATE events
    SET
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      price = COALESCE($3, price),
      category = COALESCE($4, category),
      event_date = COALESCE($5, event_date),
      location = COALESCE($6, location),
      total_seats = COALESCE($7, total_seats),
      available_seats = COALESCE($8, available_seats),
      updated_at = NOW()
    WHERE id = $9
    RETURNING *;
    `,
    [
      payload.title,
      payload.description,
      payload.price,
      payload.category,
      payload.event_date,
      payload.location,
      payload.total_seats,
      payload.available_seats,
      eventId,
    ],
  );

  return result.rows[0];
};

const deleteEvent = async (eventId: number) => {
  await pool.query(
    `DELETE FROM events WHERE id = $1`,
    [eventId],
  );
};

const hasConfirmedBookings = async (eventId: number) => {
  const result = await pool.query(
    `SELECT id
     FROM bookings
     WHERE event_id = $1
     AND status = 'confirmed'
     LIMIT 1`,
    [eventId],
  );

  return result.rows.length > 0;
};

export const eventRepository = {
  create,
  findAll,
  findUserById,
  singleEvent,
  update,
  deleteEvent,
  hasConfirmedBookings
};
