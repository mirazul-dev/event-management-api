import { pool } from "../../config/db";
import type { IBooking } from "./booking.interface";

const findEventById = async (eventId: number) => {
  const query = `
    SELECT *
    FROM events
    WHERE id = $1
  `;

  const result = await pool.query(query, [eventId]);

  return result.rows[0];
};

const createBooking = async (payload: IBooking) => {
  const { event_id, attendee_id, tickets_booked, total_price } = payload;

  const query = `
    INSERT INTO bookings (
      event_id,
      attendee_id,
      tickets_booked,
      total_price
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const result = await pool.query(query, [
    event_id,
    attendee_id,
    tickets_booked,
    total_price,
  ]);

  return result.rows[0];
};

const updateAvailableSeats = async (ticketsBooked: number, eventId: number) => {
  const query = `
    UPDATE events
    SET available_seats = available_seats - $1,
        updated_at = NOW()
    WHERE id = $2
    RETURNING *
  `;

  const result = await pool.query(query, [ticketsBooked, eventId]);

  return result.rows[0];
};

const getBookingsByAttendee = async (attendeeId: number) => {
  const query = `
    SELECT *
    FROM bookings
    WHERE attendee_id = $1
    ORDER BY created_at DESC
  `;

  const result = await pool.query(query, [attendeeId]);

  return result;
};

const findBookingById = async (bookingId: string) => {
  const query = `
    SELECT *
    FROM bookings
    WHERE id = $1
  `;

  const result = await pool.query(query, [bookingId]);

  return result.rows[0];
};

const updateBookingStatus = async (bookingId: string) => {
  const query = `
    UPDATE bookings
    SET status = 'cancelled',
        updated_at = NOW()
    WHERE id = $1
    RETURNING *
  `;

  const result = await pool.query(query, [bookingId]);

  return result;
};

const returnAvailableSeats = async (ticketsBooked: number, eventId: number) => {
  const query = `
    UPDATE events
    SET available_seats = available_seats + $1,
        updated_at = NOW()
    WHERE id = $2
    RETURNING *
  `;

  const result = await pool.query(query, [ticketsBooked, eventId]);

  return result.rows[0];
};

export const bookingRepository = {
  findEventById,
  createBooking,
  updateAvailableSeats,
  getBookingsByAttendee,
  findBookingById,
  updateBookingStatus,
  returnAvailableSeats,
};
