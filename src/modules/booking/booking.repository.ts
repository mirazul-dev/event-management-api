import { pool } from "../../config/db";
import type { IBooking } from "./booking.interface";

const findEvents = async (event_id: number) => {
  const query = `SELECT * FROM events WHERE id = $1`;
  const result = await pool.query(query, [event_id]);
  return result.rows[0];
};

const update_available_seats_into_events = async (
  tickets_booked: number,
  event_id: number,
) => {
  const result = await pool.query(
    `
    UPDATE events 
    SET available_seats = available_seats - $1 
    WHERE id = $2
    RETURNING *
    `,
    [tickets_booked, event_id],
  );
  return result.rows[0];
};

const create_booking_into_db = async (payLoad: IBooking) => {
  const { event_id, attendee_id, tickets_booked, total_price } = payLoad;
  const query = `
  INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price)
  VALUES($1,$2,$3,$4)
  RETURNING *
  `;
  const result = await pool.query(query, [
    event_id,
    attendee_id,
    tickets_booked,
    total_price,
  ]);
  return result;
};

const get_booking = async (attendee_id: number) => {
  const result = await pool.query(
    `
    SELECT * FROM bookings 
    WHERE attendee_id = $1 
    ORDER BY created_at DESC
    `,
    [attendee_id],
  );

  return result;
};

const get_event = async (event_id: number) => {
  const event = await pool.query(
    `
    SELECT * FROM events WHERE id = $1
    `,
    [event_id],
  );

  return event;
};

const cancelBooking = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM bookings WHERE id = $1
    `,
    [id],
  );
  return result;
};

const update_cancel_booking = async (id: string) => {
  const result = await pool.query(
    `
    UPDATE bookings
    SET status = 'cancelled'
    WHERE id = $1
    RETURNING *
    `,
    [id],
  );
  return result;
};

const back_seats_in_events = async (
  tickets_booked: string,
  event_id: number,
) => {
  const result = await pool.query(
    `
    UPDATE events
    SET available_seats = available_seats + $1
    WHERE id = $2
    `,
    [tickets_booked, event_id],
  );

  return result;
};

export const bookingRepository = {
  findEvents,
  update_available_seats_into_events,
  create_booking_into_db,
  get_booking,
  get_event,
  cancelBooking,
  update_cancel_booking,
  back_seats_in_events,
};
