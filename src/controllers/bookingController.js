import Booking from "../models/Booking.js";
import bookingService from "../services/bookingService.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";

class BookingController {
  // POST /bookings
  createBooking = catchAsync(async (req, res) => {
    const { roomId, startTime, endTime } = req.body;
    const userId = req.user.id; // logged-in user only, can't book for someone else

    await bookingService.validateNewBooking(roomId, startTime, endTime);

    const booking = await Booking.create({ userId, roomId, startTime, endTime });
    res.status(201).json(booking);
  });

  // GET /bookings?roomId=&userId=
  getAllBookings = catchAsync(async (req, res) => {
    const filter = {};
    if (req.query.roomId) filter.roomId = req.query.roomId;
    if (req.query.userId) filter.userId = req.query.userId;

    const bookings = await Booking.find(filter);
    res.status(200).json(bookings);
  });

  // GET /bookings/:id
  getBookingById = catchAsync(async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) throw new AppError("Booking not found", 404);
    res.status(200).json(booking);
  });

  // DELETE /bookings/:id
  cancelBooking = catchAsync(async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) throw new AppError("Booking not found", 404);

    await booking.deleteOne();
    res.status(204).send();
  });
}

export default new BookingController();
