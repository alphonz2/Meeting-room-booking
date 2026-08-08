import express from "express";
import bookingController from "../controllers/bookingController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import { createBookingSchema } from "../validators/bookingValidator.js";

const router = express.Router();

router.use(isAuthenticated); // every booking route needs a logged-in user

router.post("/", validate(createBookingSchema), bookingController.createBooking);
router.get("/", bookingController.getAllBookings);
router.get("/:id", bookingController.getBookingById);
router.delete("/:id", bookingController.cancelBooking);

export default router;
