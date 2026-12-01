import pool from "../../config/db";
import { AppError } from "../../utils/appError";
import type { BookingInsert, CreateBookingInput } from "./booking.type";

const create = async (
  payload: BookingInsert,
  attendeeId: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1. Decrease available seats
    const eventResult = await client.query(
      `UPDATE events
       SET available_seats = available_seats - $1
       WHERE id = $2
       AND available_seats >= $1
       RETURNING price`,
      [payload.tickets_booked, payload.event_id],
    );

    if (eventResult.rowCount === 0) {
      throw new AppError(400, false, "Insufficient seats available");
    }

    // 2. Calculate total price
    const total_price =
      Number(eventResult.rows[0].price) * payload.tickets_booked;

    // 3. Insert booking
    const bookingResult = await client.query(
      `INSERT INTO bookings (
        event_id,
        attendee_id,
        tickets_booked,
        total_price,
        status
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`,
      [
        payload.event_id,
        attendeeId,
        payload.tickets_booked,
        total_price,
        "confirmed",
      ],
    );

    // 4. Save changes
    await client.query("COMMIT");

    return bookingResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const findBookingById = async (bookingId: number) => {
  const result = await pool.query(
    `SELECT
      bookings.id,
      bookings.attendee_id,
      bookings.event_id,
      bookings.tickets_booked,
      bookings.status,
      events.event_date
    FROM bookings
    INNER JOIN events ON bookings.event_id = events.id
    WHERE bookings.id = $1`,
    [bookingId],
  );

  return result.rows[0];
};

const userBooking = async (userId: number) => {
  const result = await pool.query(
    `
      SELECT
        bookings.id,
        bookings.tickets_booked,
        bookings.total_price,
        bookings.status,

        JSON_BUILD_OBJECT(
          'id', events.id,
          'title', events.title,
          'event_date', events.event_date,
          'location', events.location
        ) AS event,

        bookings.created_at

      FROM bookings
      INNER JOIN events
        ON bookings.event_id = events.id

      WHERE bookings.attendee_id = $1
    `,
    [userId],
  );

  return result.rows;
};

const cancel = async (
  bookingId: number,
  eventId: number,
  ticketsBooked: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Update booking status
    const bookingResult = await client.query(
      `UPDATE bookings
       SET status = 'cancelled'
       WHERE id = $1
       AND status != 'cancelled'
       RETURNING *`,
      [bookingId],
    );

    if (bookingResult.rowCount === 0) {
      throw new AppError(409, false, "Booking already cancelled");
    }

    // Restore available seats
    await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1
       WHERE id = $2`,
      [ticketsBooked, eventId],
    );

    await client.query("COMMIT");

    return bookingResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const bookingRepository = {
  create,
  findBookingById,
  userBooking,
  cancel,
};
