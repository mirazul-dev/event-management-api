import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import validateRequest from "../../middleware/validateRequest";
import { USER_ROLE } from "../../types/role";
import { eventController } from "./event.controller";
import { eventValidation } from "./event.validation";

const router = Router();

router.post(
  "/",
  auth(USER_ROLE.organizer),
  validateRequest(eventValidation.eventValidationSchema),
  eventController.createEvent,
);

router.get(
  "/",
  validateRequest(eventValidation.get_event_validation_by_query),
  eventController.getAllEvents,
);

router.get(
  "/:id",
  validateRequest(eventValidation.get_event_validation_by_id),
  eventController.getSingleEvent,
);

router.patch(
  "/:id",
  auth(USER_ROLE.organizer),
  validateRequest(eventValidation.updateEventValidationSchema),
  eventController.updateEvent,
);
router.delete(
  "/:id",
  auth(USER_ROLE.organizer),
  validateRequest(eventValidation.updateEventValidationSchema),
  eventController.deleteEvent,
);

export const eventRoute = router;
