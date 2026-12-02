import { Router } from "express";
import {  verifyJWT } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";

const router = Router();

router.route("/events").post(verifyJWT, eventController.createEvent);
router.route("/events").get(eventController.getAllEvents);
router.route("/events/:id").get(verifyJWT, eventController.getSingleEventById);
router.route("/events/:id").patch(verifyJWT, eventController.updateEvent);

export default router;
