import { Router } from "express";
import { vefiryJWT } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";

const router = Router();

router.route("/events").post(vefiryJWT, eventController.createEvent);
router.route("/events").get(eventController.getAllEvents);
router.route("/events/:id").get(eventController.getSingleEventById);
router.route("/events/:id").patch(eventController.updateEvent);

export default router;
