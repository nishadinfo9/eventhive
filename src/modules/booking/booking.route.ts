import { Router } from "express";
import { bookingController } from "./booking.controller";
import { verifyJWT } from "../../middleware/auth.middleware";

const router = Router()

router.route("/bookings").post(verifyJWT, bookingController.createBooking)
router.route("/bookings").get(verifyJWT, bookingController.getUserBooking)
router.route("/bookings/:id/cancel").patch(verifyJWT, bookingController.cancelBooking)

export default router