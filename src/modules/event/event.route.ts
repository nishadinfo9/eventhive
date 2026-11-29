import { Router } from "express";
import { vefiryJWT } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";
const router = Router();

router.route("/events").post(vefiryJWT, eventController.createEvent);

export default router;
