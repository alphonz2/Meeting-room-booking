import express from "express";
import roomController from "../controllers/roomController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import { createRoomSchema, updateRoomSchema } from "../validators/roomValidator.js";

const router = express.Router();

router.use(isAuthenticated); // every room route needs a logged-in user

router.post("/", validate(createRoomSchema), roomController.createRoom);
router.get("/", roomController.getAllRooms);
router.get("/location/:location", roomController.getRoomsByLocation); // must come before /:id
router.get("/:id", roomController.getRoomById);
router.patch("/:id", validate(updateRoomSchema), roomController.updateRoom);
router.delete("/:id", roomController.deleteRoom);

export default router;
