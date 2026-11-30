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

export const bookingService = { bookingTickets };
