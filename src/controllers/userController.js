import bcrypt from "bcrypt";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";

class UserController {
  // POST /users
  createUser = catchAsync(async (req, res) => {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) throw new AppError("Email already registered", 400);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    res.status(201).json({ id: user._id, name: user.name, email: user.email });
  });

  // GET /users/:id
  getUserById = catchAsync(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) throw new AppError("User not found", 404);

    res.status(200).json({ id: user._id, name: user.name, email: user.email });
  });
}

export default new UserController();
