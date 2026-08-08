import { z } from "zod";

export const createRoomSchema = z.object({
  name: z.string().min(1, "name is required"),
  capacity: z.number().int().positive("capacity must be a positive number"),
  location: z.string().min(1, "location is required"),
  isActive: z.boolean().optional(),
});

// update is partial, user can send just the fields they want to change
export const updateRoomSchema = createRoomSchema.partial();
