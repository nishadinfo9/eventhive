import { AppError } from "../../utils/appError";
import { eventRepository } from "../event/event.repository";
import { bookingRepository } from "./booking.repository";
import type { CreateBookingInput } from "./booking.type";

const createBooking = async (
  payload: CreateBookingInput,
  attendeeId: number,
) => {
  const event = await eventRepository.singleEvent(payload.event_id);

  if (!event) {
    throw new AppError(404, "Event not found");
  }

  if (event.organizer_id === attendeeId) {
    throw new AppError(403, "Organizers cannot book their own events");
  }

  if (new Date(event.event_date).getTime() < Date.now()) {
    throw new AppError(400, "Event has already passed");
  }

  if (event.available_seats < payload.tickets_booked) {
    throw new AppError(400, "Insufficient seats available");
  }

  const total_price = event.price * payload.tickets_booked;

  const booking = await bookingRepository.create(
    {
      event_id: payload.event_id,
      attendee_id: attendeeId,
      tickets_booked: payload.tickets_booked,
      total_price,
      status: "confirmed",
    },
    attendeeId,
  );

  if (!booking) {
    throw new AppError(500, "Failed to create booking");
  }

  return booking;
};
const getUserBooking = async (userId: number) => {
  const booking = await bookingRepository.userBooking(userId);
  if (!booking) {
    throw new AppError(404, "Booking not found");
  }
  return booking;
};

const cancelBooking = async (bookingId: number, attendeeId: number) => {
  const booking = await bookingRepository.findBookingById(bookingId);

  if (!booking) {
    throw new AppError(404, "Booking not found");
  }

  if (booking.attendee_id !== attendeeId) {
    throw new AppError(403, "You are not authorized");
  }

  if (booking.status === "cancelled") {
    throw new AppError(409, "Booking already cancelled");
  }

  if (new Date(booking.event_date).getTime() <= Date.now()) {
    throw new AppError(
      400,
      "Cannot cancel booking after the event has started",
    );
  }

  const result = await bookingRepository.cancel(
    booking.id,
    booking.event_id,
    booking.tickets_booked,
  );

  return result;
};

export const bookingService = {
  createBooking,
  getUserBooking,
  cancelBooking,
};
