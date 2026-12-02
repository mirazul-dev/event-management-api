import * as z from "zod";

const registerValidationSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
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
