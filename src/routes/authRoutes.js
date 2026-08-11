import express from "express";
import authController from "../controllers/authController.js";
import validate from "../middleware/validate.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import { loginSchema } from "../validators/userValidator.js";

const router = express.Router();

router.post("/login", validate(loginSchema), authController.login);
router.post("/logout", isAuthenticated, authController.logout);

export default router;
