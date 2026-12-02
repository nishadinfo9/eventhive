import { AppError } from "../../utils/appError";
import { formatValidationError } from "../../utils/validationError";
import { eventRepository } from "./event.repository";
import type { EventInput, EventResponse } from "./event.type";
import { createEventSchema, updateEventSchema } from "./event.validation";

const createEvent = async (payload: EventInput) => {
  const result = createEventSchema.safeParse(payload);

  if (!result.success) {
    throw new AppError(
      400,
      "validation failure",
      formatValidationError(result.error),
    );
  }

  try {
    const data = await eventRepository.create(payload);
    return data;
  } catch (error) {
    console.log(error);
  }
};

const getAllEvents = async () => {
  const result = await eventRepository.findAll();
  if (!result) {
    return [];
  }
  return result;
};

const getSingleEventById = async (
  eventId: number,
  userId: number,
): Promise<EventResponse> => {
  const event = await eventRepository.singleEvent(eventId);
  if (!event) {
    throw new AppError(404,  "event not found");
  }

  if (event.organizer_id !== userId) {
    throw new AppError(403,  "You are not authorized");
  }

  return event;
};

const updateEvent = async (
  eventId: number,
  userId: number,
  payload: EventInput,
) => {
  const result = updateEventSchema.safeParse(payload);

  if (!result.success) {
    throw new AppError(
      400,
      
      "validation failure",
      formatValidationError(result.error),
    );
  }

  try {
    const event = await eventRepository.singleEvent(eventId);

    if (!event) {
      throw new AppError(404,  "Event not found");
    }

    if (event.organizer_id !== userId) {
      throw new AppError(403,  "You are not authorized");
    }

    return await eventRepository.update(eventId, payload);
  } catch (error) {
    if (error instanceof Error) {
      console.log(error);
      throw new AppError(500,  error.message, error);
    }
  }
};

const deleteEvent = async (eventId: number, userId: number) => {
  const event = await eventRepository.singleEvent(eventId);

  if (!event) {
    throw new AppError(404, "Event not found");
  }

  if (event.organizer_id !== userId) {
    throw new AppError(
      403,
      "You are not authorized to delete this event",
    );
  }

  const hasConfirmedBookings =
    await eventRepository.hasConfirmedBookings(eventId);

  if (hasConfirmedBookings) {
    throw new AppError(
      400,
      "Cannot delete event because it has confirmed bookings",
    );
  }

  await eventRepository.deleteEvent(eventId);

  return null;
};

export const eventService = {
  createEvent,
  getAllEvents,
  getSingleEventById,
  updateEvent,
  deleteEvent
};
