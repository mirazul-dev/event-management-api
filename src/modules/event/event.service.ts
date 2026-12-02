import AppError from "../../utils/AppError";
import type {
  IEvent,
  IEventQuery,
  IUpdateEvent,
  IUpdateEventPayload,
} from "./event.interface";
import { eventRepository } from "./event.repository";

const createEvent = async (payLoad: IEvent, organizer_id: number) => {
  const result = await eventRepository.createEventIntoDB(payLoad, organizer_id);
  return result;
};

const getAllEvents = async (query: IEventQuery) => {
  const result = await eventRepository.getAllEventsFromDB(query);
  return result;
};

const getSingleEvent = async (id: string) => {
  const event = await eventRepository.getSingleEventFromDB(id);
  if (!event) {
    throw new AppError(404, "Event Not Found!!");
  }

  const organizer_id = event.organizer_id;

  const organizer = await eventRepository.getOrganizerFromDB(
    organizer_id as number,
  );

  return { ...event, organizer };
};

const updateEvent = async (
  id: string,
  payLoad: IUpdateEvent,
  user_id: number,
) => {
  const event = await eventRepository.getSingleEventFromDB(id);

  if (!event) {
    throw new AppError(404, "Event not found");
  }

  if (event.organizer_id !== user_id) {
    throw new AppError(403, "You are not authorized to update this event");
  }

  const updatedPayload: IUpdateEventPayload = { ...payLoad };

  if (payLoad.total_seats !== undefined) {
    const sold = await eventRepository.getSoldTickets(id);
    const availableSeats = payLoad.total_seats - sold;

    if (availableSeats < 0) {
      throw new AppError(400, "Total seats cannot be less than sold tickets");
    }

    updatedPayload.available_seats = availableSeats;
  }

  const result = await eventRepository.updateEventIntoDB(id, updatedPayload);
  return result;
};

const deleteEvent = async (id: string, user_id: number) => {
  const event = await eventRepository.getSingleEventFromDB(id);

  if (!event) {
    throw new AppError(404, "Event not found");
  }

  if (event.organizer_id !== user_id) {
    throw new AppError(403, "You are not authorized to delete this event");
  }

  const confirmEvent = await eventRepository.getConfirmTickets(id);
  if (confirmEvent) {
    throw new AppError(400, "Event has confirmed bookings");
  }

  const result = await eventRepository.deleteEvent(id);
  return result;
};

export const eventService = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
};
