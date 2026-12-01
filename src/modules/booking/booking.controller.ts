import type { RequestHandler } from "express";
import { AppError } from "../../utils/appError";
import { createBookingSchema } from "./booking.validation";
import { formatValidationError } from "../../utils/validationError";
import { bookingService } from "./booking.service";
import { AppResponse } from "../../utils/appResponse";

const createBooking: RequestHandler = async (req, res) => {
  if (!req.user.id) {
    throw new AppError(401, false, "unauthorize access");
  }

  try {
    const result = createBookingSchema.safeParse(req.body);

    if (!result.success) {
      throw new AppError(
        400,
        false,
        "validation failure",
        formatValidationError(result.error),
      );
    }
    console.log(result.data);
    const data = await bookingService.createBooking(result.data, req.user.id);
    return res.json(new AppResponse(true, "Tickets booked successfully", data));
  } catch (error) {
    console.log(error);
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};

const getUserBooking: RequestHandler = async (req, res) => {
  console.log(req.user)
  if (!req.user?.id) {
    throw new AppError(401, false, "Unauthorized access");
  }
  try {
    const booking = await bookingService.getUserBooking(req.user.id);
    return res.json(
      new AppResponse(true, "Tickets booked successfully", booking),
    );
  } catch (error) {
    console.log(error);
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};

const cancelBooking: RequestHandler = async (req, res) => {
  if (!req.user?.id) {
    throw new AppError(401, false, "Unauthorized access");
  }

  const bookingId = Number(req.params.id);

  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    throw new AppError(400, false, "Invalid booking ID");
  }

  const result = await bookingService.cancelBooking(bookingId, req.user.id);

  return res.json(
    new AppResponse(true, "Booking cancelled successfully", result),
  );
};

export const bookingController = {
  createBooking,
  getUserBooking,
  cancelBooking,
};
