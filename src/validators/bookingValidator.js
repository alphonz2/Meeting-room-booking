import { z } from "zod";

export const createBookingSchema = z
  .object({
    roomId: z.string().min(1, "roomId is required"),
    startTime: z.coerce.date({ invalid_type_error: "startTime must be a valid date" }),
    endTime: z.coerce.date({ invalid_type_error: "endTime must be a valid date" }),
  })
  .refine((data) => data.endTime > data.startTime, {
    message: "endTime must be after startTime",
    path: ["endTime"],
  });
