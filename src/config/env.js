import dotenv from "dotenv";

// this is the ONLY file that touches process.env directly
// every other file imports configENV instead
dotenv.config();

const configENV = {
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1d",
};

export default configENV;