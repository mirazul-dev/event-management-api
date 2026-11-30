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

export const bookingRepository = {
  findEvents,
  update_available_seats_into_events,
  create_booking_into_db,
};
