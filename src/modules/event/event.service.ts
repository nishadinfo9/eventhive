import { AppError } from "../../utils/appError";
import { formatValidationError } from "../../utils/validationError";
import { eventRepository } from "./event.repository";
import type { EventInput } from "./event.type";
import { createEventSchema, updateEventSchema } from "./event.validation";

const createEvent = async (payload: EventInput) => {
  const result = createEventSchema.safeParse(payload);

  if (!result.success) {
    throw new AppError(
      400,
      false,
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

const getSingleEventById = async (eventId: number) => {
  const result = await eventRepository.singleEvent(eventId);
  if (!result) {
    throw new AppError(404, false, "event not found");
  }
  return result;
};

const updateEvent = async (eventId: number, payload: EventInput) => {
    const result = updateEventSchema.safeParse(payload);

  if (!result.success) {
    throw new AppError(
      400,
      false,
      "validation failure",
      formatValidationError(result.error),
    );
  }
  
  try {
    const data = await eventRepository.update(eventId, payload);
    return data;
  } catch (error) {
    if (error instanceof Error) {
      console.log(error)
      throw new AppError(500, false, error.message, error);
    }
  }
};

export const eventService = {
  createEvent,
  getAllEvents,
  getSingleEventById,
  updateEvent,
};
