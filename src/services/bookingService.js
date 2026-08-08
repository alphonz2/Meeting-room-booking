import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import AppError from "../utils/AppError.js";

class BookingService {
  // checks if a room is booked during the given time range
  // classic overlap condition: existing.start < newEnd AND existing.end > newStart
  async hasOverlap(roomId, startTime, endTime, excludeBookingId = null) {
    const query = {
      roomId,
      startTime: { $lt: endTime },
      endTime: { $gt: startTime },
    };

    if (excludeBookingId) {
      query._id = { $ne: excludeBookingId };
    }

    const overlapping = await Booking.findOne(query);
    return !!overlapping;
  }

  // runs all the checks needed before a booking is allowed to be created
  async validateNewBooking(roomId, startTime, endTime) {
    const room = await Room.findById(roomId);
    if (!room) {
      throw new AppError("Room not found", 404);
    }

    if (!room.isActive) {
      throw new AppError("This room is inactive and cannot be booked", 409);
    }

    const overlap = await this.hasOverlap(roomId, startTime, endTime);
    if (overlap) {
      throw new AppError("Room is already booked for this time range", 409);
    }

    return room;
  }

  // used when deleting a room, blocks it if there is any booking that hasn't ended yet
  async roomHasFutureBookings(roomId) {
    const now = new Date();
    const futureBooking = await Booking.findOne({ roomId, endTime: { $gt: now } });
    return !!futureBooking;
  }
}

export default new BookingService();
