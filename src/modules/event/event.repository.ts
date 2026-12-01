import { pool } from "../../config/db";
import type { IEvent, IEventQuery } from "./event.interface";

const createEventIntoDB = async (payLoad: IEvent, organizer_id: Number) => {
  const { title, description, category, date, location, total_seats, price } =
    payLoad;

  const event = await pool.query(
    `
  INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
  VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)
  RETURNING *
  `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
      organizer_id,
    ],
  );

  return event.rows[0];
};

const getAllEventsFromDB = async (query: IEventQuery) => {
  const { search } = query;
  let queryText = `SELECT * FROM events`;

  const values: string[] = [];

  if (search) {
    values.push(`%${search}%`);
    queryText += ` WHERE title ILIKE $1 OR description ILIKE $1`;
  }

  queryText += ` ORDER BY created_at DESC`;

  const result = await pool.query(queryText, values);
  return result.rows;
};

const getSingleEventFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [id],
  );

  return result.rows[0];
};

const getOrganizerFromDB = async (organizer_id: number) => {
  const organizer = await pool.query(
    `
    SELECT id, name, email FROM users WHERE id=$1
    `,
    [organizer_id],
  );

  return organizer.rows[0];
};

const updateEventIntoDB = async (id: string, payLoad: Partial<IEvent>) => {
  const fields = Object.keys(payLoad);
  const values = Object.values(payLoad);

  const setQuery = fields
    .map((field, index) => `${field} = $${index + 1}`)
    .join(", ");

  const query = `
    UPDATE events
    SET ${setQuery}, updated_at = NOW()
    WHERE id = $${values.length + 1}
    RETURNING * 
    `;

  const result = await pool.query(query, [...values, id]);
  return result;
};

const getSoldTickets = async (event_id: string) => {
  const result = await pool.query(
    `
    SELECT COALESCE(SUM(tickets_booked), 0) AS sold 
    FROM bookings 
    WHERE event_id = $1 
    AND status = 'confirmed'
    `,
    [event_id],
  );

  return Number(result.rows[0].sold);
};

const getConfirmTickets = async (event_id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM bookings  
    WHERE event_id = $1 
    AND status = 'confirmed'
    `,
    [event_id],
  );
  return result.rows[0];
};

const deleteEvent = async (event_id: string) => {
  const result = await pool.query(
    `
    DELETE FROM events WHERE id = $1
    `,
    [event_id],
  );

  return result;
};

export const eventRepository = {
  createEventIntoDB,
  getAllEventsFromDB,
  getSingleEventFromDB,
  getOrganizerFromDB,
  getSoldTickets,
  updateEventIntoDB,
  getConfirmTickets,
  deleteEvent,
};
