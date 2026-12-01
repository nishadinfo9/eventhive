import { AppError } from "../../utils/appError";
import { eventRepository } from "../event/event.repository";
import { bookingRepository } from "./booking.repository";
import type { CreateBookingInput } from "./booking.type";

const createBooking = async (
  payload: CreateBookingInput,
  attendeeId: number,
) => {
  // 1. Find event
  const event = await eventRepository.singleEvent(payload.event_id);

  if (!event) {
    throw new AppError(404, false, "Event not found");
  }

  // 2. Prevent organizer from booking own event
  if (event.organizer_id === attendeeId) {
    throw new AppError(403, false, "Organizers cannot book their own events");
  }

  // 3. Check event date
  if (new Date(event.event_date).getTime() < Date.now()) {
    throw new AppError(400, false, "Event has already passed");
  }

  // 4. Check available seats
  if (event.available_seats < payload.tickets_booked) {
    throw new AppError(400, false, "Insufficient seats available");
  }

  // 5. Calculate total price
  const total_price = event.price * payload.tickets_booked;

  // 6. Create booking and decrement seats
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
    throw new AppError(500, false, "Failed to create booking");
  }

  return booking;
};
const getUserBooking = async (userId: number) => {
  const booking = await bookingRepository.userBooking(userId);
  if (!booking) {
    throw new AppError(404, false, "Booking not found");
  }
  return booking;
};

const cancelBooking = async (
  bookingId: number,
  attendeeId: number,
) => {
  // 1. Find booking
  const booking = await bookingRepository.findBookingById(bookingId);
console.log('booking.attendee_id',booking.attendee_id)
console.log('attendeeId',attendeeId)
  if (!booking) {
    throw new AppError(404, false, "Booking not found");
  }

  // 2. Check booking ownership
  if (booking.attendee_id !== attendeeId) {
    throw new AppError(403, false, "You cannot cancel this booking");
  }

  // 3. Check booking status
  if (booking.status === "cancelled") {
    throw new AppError(409, false, "Booking already cancelled");
  }

  // 4. Check event date
  if (new Date(booking.event_date).getTime() <= Date.now()) {
    throw new AppError(
      400,
      false,
      "Cannot cancel booking after the event has started",
    );
  }

  // 5. Cancel booking and restore seats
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
