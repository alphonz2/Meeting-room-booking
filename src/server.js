import express from "express";
import configENV from "./config/env.js";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

connectDB();

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/rooms", roomRoutes);
app.use("/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.send("Meeting Room Booking API is running...");
});

// unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// this always goes last, catches every error passed to next()
app.use(errorHandler);

app.listen(configENV.PORT, () => {
  console.log(`Server running on port ${configENV.PORT}`);
});
