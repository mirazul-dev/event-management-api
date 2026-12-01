import * as z from "zod";

const eventValidationSchema = z.object({
  body: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    date: z.string(),
    location: z.string(),
    total_seats: z.number(),
    price: z.number(),
  }),
});

const get_event_validation_by_query = z.object({
  query: z.object({
    search: z.string().trim().min(1).optional(),
  }),
});

const get_event_validation_by_id = z.object({
  params: z.object({
    id: z.string().regex(/^[1-9]\d*$/, "Event ID must be a positive integer"),
  }),
});

const updateEventValidationSchema = z.object({
  body: z
    .object({
      title: z.string().min(1, "Title cannot be empty").optional(),

      description: z.string().min(1, "Description cannot be empty").optional(),

      category: z.string().min(1, "Category cannot be empty").optional(),

      date: z.string().min(1, "Date cannot be empty").optional(),

      location: z.string().min(1, "Location cannot be empty").optional(),

      total_seats: z.number().int().positive().optional(),

      price: z.number().nonnegative().optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field is required",
    }),
});

export const eventValidation = {
  eventValidationSchema,
  get_event_validation_by_query,
  updateEventValidationSchema,
  get_event_validation_by_id,
};
