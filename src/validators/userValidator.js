import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "name must be at least 2 characters"),
  email: z.string().email("invalid email"),
  password: z
    .string()
    .min(8, "password must be at least 8 characters")
    .regex(/[a-z]/, "password must contain a lowercase letter")
    .regex(/[A-Z]/, "password must contain an uppercase letter")
    .regex(/[0-9]/, "password must contain a number")
    .regex(/[^a-zA-Z0-9]/, "password must contain a special character"),
});

export const loginSchema = z.object({
  email: z.string().email("invalid email"),
  password: z.string().min(1, "password is required"),
});
