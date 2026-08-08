import express from "express";
import userController from "../controllers/userController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import { registerSchema } from "../validators/userValidator.js";

const router = express.Router();

// creating a user acts as registration, no login needed yet
router.post("/", validate(registerSchema), userController.createUser);

// viewing a user requires being logged in
router.get("/:id", isAuthenticated, userController.getUserById);

export default router;
