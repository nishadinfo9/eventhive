import { Router } from "express";
import { authControllers } from "./auth.controller";

const router = Router();

router.route("/auth/signup").post(authControllers.registerUser);
router.route("/auth/login").post(authControllers.loginUser);

export default router;
