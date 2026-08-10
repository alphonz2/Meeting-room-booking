import Room from "../models/Room.js";
import bookingService from "../services/bookingService.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";

class RoomController {
  // POST /rooms
  createRoom = catchAsync(async (req, res) => {
    const room = await Room.create({
      ...req.body,
      name: req.body.name?.toLowerCase(),
      location: req.body.location?.toLowerCase(),
    });
    res.status(201).json(room);
  });

  // GET /rooms
  getAllRooms = catchAsync(async (req, res) => {
    const rooms = await Room.find();
    res.status(200).json(rooms);
  });

  // GET /rooms/:id
  getRoomById = catchAsync(async (req, res) => {
    const room = await Room.findById(req.params.id);
    if (!room) throw new AppError("Room not found", 404);
    res.status(200).json(room);
  });

  // PATCH /rooms/:id
  updateRoom = catchAsync(async (req, res) => {
    const updates = { ...req.body };
    if (updates.name) updates.name = updates.name.toLowerCase();
    if (updates.location) updates.location = updates.location.toLowerCase();

    const room = await Room.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!room) throw new AppError("Room not found", 404);
    res.status(200).json(room);
  });

  // GET /rooms/location/:location
  getRoomsByLocation = catchAsync(async (req, res) => {
    const searchLocation = req.params.location.toLowerCase();
    const rooms = await Room.find({ location: { $regex: searchLocation } });
    res.status(200).json(rooms);
  });

  // DELETE /rooms/:id
  deleteRoom = catchAsync(async (req, res) => {
    const room = await Room.findById(req.params.id);
    if (!room) throw new AppError("Room not found", 404);

    const hasFutureBookings = await bookingService.roomHasFutureBookings(room._id);
    if (hasFutureBookings) throw new AppError("Cannot delete a room that has future bookings", 409);

    await room.deleteOne();
    res.status(204).send();
  });
}

export default new RoomController();
