import AppError from "../../utils/AppError";
import type { IBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const bookingTickets = async (payLoad: IBooking, user_id: number) => {
  const { event_id, tickets_booked } = payLoad;

  const event = await bookingRepository.findEvents(event_id);

  if (!event) {
    throw new AppError(404, "Event Not Found");
  }

  if (event.organizer_id === user_id) {
    throw new AppError(403, "Organizers cannot book their own events");
  }

  const eventDate = new Date(event.date);
  if (eventDate.getTime() < Date.now()) {
    throw new AppError(400, "Event already passed");
  }

  if (event.available_seats < tickets_booked) {
    throw new AppError(400, "Insufficient seats available");
  }

  const total_price = event.price * tickets_booked;

  await bookingRepository.update_available_seats_into_events(
    tickets_booked,
    event_id,
  );

  const booking_data = {
    event_id,
    attendee_id: user_id,
    tickets_booked,
    total_price,
  };

  const result = await bookingRepository.create_booking_into_db(booking_data);
  return result;
};

const getBooking = async (attendee_id: number) => {
  const result = await bookingRepository.get_booking(attendee_id);

  const {
    event_id,
    attendee_id: attendee,
    updated_at,
    ...new_result
  } = result.rows[0];

  const new_event = await bookingRepository.get_event(event_id);

  const { id, title, date, location } = new_event.rows[0];

  const event = { id, title, date, location };

  return { ...new_result, event };
};

export const bookingService = { bookingTickets, getBooking };
