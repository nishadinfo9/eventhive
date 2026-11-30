import { z } from "zod";

export const createEventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description is too short"),
  price: z.number().min(0, "Price cannot be negative"),
  category: z.enum(["tech", "music", "workshop"]),
  event_date: z.coerce.date(),
  location: z.string().min(3, "Location is required"),
  total_seats: z.number().int().positive(),
  available_seats: z.number().int().min(0),
})

export const updateEventSchema = createEventSchema
  .partial()
  .refine(
    (data) =>
      data.available_seats === undefined ||
      data.total_seats === undefined ||
      data.available_seats <= data.total_seats,
    {
      message: "Available seats cannot exceed total seats",
      path: ["available_seats"],
    },
  );