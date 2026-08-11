import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import BlacklistedToken from "../models/BlacklistedToken.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";
import configENV from "../config/env.js";

const generateToken = (user) => {
  return jwt.sign({ id: user._id }, configENV.JWT_SECRET, {
    expiresIn: configENV.JWT_EXPIRES_IN,
  });
};

class AuthController {
  // POST /auth/login
  login = catchAsync(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) throw new AppError("Invalid email or password", 400);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new AppError("Invalid email or password", 400);

    const token = generateToken(user);

    res.status(200).json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  });

  // POST /auth/logout
  // runs after isAuthenticated, so req.token is already set
  logout = catchAsync(async (req, res) => {
    const decoded = jwt.decode(req.token);

    await BlacklistedToken.create({
      token: req.token,
      expiresAt: new Date(decoded.exp * 1000), // jwt exp is in seconds, Date needs ms
    });

    res.status(200).json({ success: true, message: "Logged out successfully" });
  });
}

export default new AuthController();
