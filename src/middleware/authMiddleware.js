import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";
import configENV from "../config/env.js";
import BlacklistedToken from "../models/BlacklistedToken.js";

export const isAuthenticated = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Please log in first", 401));
  }

  const token = authHeader.split(" ")[1];

  try {
    // token was already logged-out, reject it even if it's not expired yet
    const isBlacklisted = await BlacklistedToken.findOne({ token });
    if (isBlacklisted) {
      return next(new AppError("Session ended, please log in again", 401));
    }

    const decoded = jwt.verify(token, configENV.JWT_SECRET);
    req.user = { id: decoded.id };
    req.token = token; // needed by logout to blacklist this exact token
    next();
  } catch (error) {
    next(new AppError("Invalid or expired token", 401));
  }
};
