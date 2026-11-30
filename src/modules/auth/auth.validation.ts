import * as z from "zod";

const registerValidationSchema = z.object({
  body: z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    role: z.enum(["attendee", "organizer"]).default("attendee"),
  }),
});

const loginValidationSchema = z.object({
  body: z.object({
    email: z.email(),
    password: z.string(),
  }),
});

export const authValidation = {
  registerValidationSchema,
  loginValidationSchema,
};
