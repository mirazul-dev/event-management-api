import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/role";
import { bookingController } from "./booking.controller";

const router = Router();
console.log("this is booking route");

router.post(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.bookingTickets,
);

router.get(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.getBooking,
);

export const bookingRoute = router;
