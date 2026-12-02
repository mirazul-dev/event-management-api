import AppError from "../../utils/AppError";
import type { IBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const bookingTickets = async (payload: IBooking, userId: number) => {
  const { event_id, tickets_booked } = payload;

  const event = await bookingRepository.findEventById(event_id);

  if (!event) {
    throw new AppError(404, "Event Not Found");
  }

  if (event.organizer_id === userId) {
    throw new AppError(403, "Organizers cannot book their own events");
  }

  if (new Date(event.date).getTime() <= Date.now()) {
    throw new AppError(400, "Event already passed");
  }

  if (event.available_seats < tickets_booked) {
    throw new AppError(400, "Insufficient seats available");
  }

  const total_price = event.price * tickets_booked;

  const bookingData = {
    event_id,
    attendee_id: userId,
    tickets_booked,
    total_price,
  };

  const result = await bookingRepository.createBooking(bookingData);

  await bookingRepository.updateAvailableSeats(tickets_booked, event_id);

  return result;
};

const getBooking = async (attendeeId: number) => {
  const result = await bookingRepository.getBookingsByAttendee(attendeeId);

  const bookings = await Promise.all(
    result.rows.map(async (booking) => {
      const { event_id, attendee_id, updated_at, ...bookingData } = booking;

      const event = await bookingRepository.findEventById(event_id);

      return {
        ...bookingData,
        event: {
          id: event.id,
          title: event.title,
          date: event.date,
          location: event.location,
        },
      };
    }),
  );

  return bookings;
};

const cancelBooking = async (bookingId: string, userId: number) => {
  const booking = await bookingRepository.findBookingById(bookingId);

  if (!booking) {
    throw new AppError(404, "Not Found");
  }

  if (booking.attendee_id !== userId) {
    throw new AppError(403, "Forbidden");
  }

  if (booking.status === "cancelled") {
    throw new AppError(409, "Conflict");
  }

  const event = await bookingRepository.findEventById(booking.event_id);

  if (!event) {
    throw new AppError(404, "Event Not Found");
  }

  if (new Date(event.date).getTime() <= Date.now()) {
    throw new AppError(400, "Event already passed");
  }

  const result = await bookingRepository.updateBookingStatus(bookingId);

  await bookingRepository.returnAvailableSeats(
    booking.tickets_booked,
    booking.event_id,
  );

  return result.rows[0];
};

export const bookingService = {
  bookingTickets,
  getBooking,
  cancelBooking,
};
