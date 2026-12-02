import { z } from "zod";

const create_booking_validation = z.object({
  body: z.object({
    event_id: z
      .number()
      .int("Event ID must be an integer")
      .positive("Event ID must be positive"),
    tickets_booked: z
      .number()
      .int("Tickets must be an integer")
      .positive("Tickets must be at least 1"),
  }),
});
const booking_id_validation_schema = z.object({
  params: z.object({
    id: z.string().regex(/^[1-9]\d*$/, "Invalid booking ID"),
  }),
});

export const bookingValidation = {
  create_booking_validation,
  booking_id_validation_schema,
};
