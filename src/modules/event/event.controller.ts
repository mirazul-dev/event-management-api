import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response) => {
  if (!req.user) {
    return sendResponse(res, {
      statusCode: 401,
      success: false,
      message: "Unauthorized user",
    });
  }

  const result = await eventService.createEvent(req.body, req.user.id);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Event created successfully",
    data: result,
  });
};

const getAllEvents = async (req: Request, res: Response) => {
  const result = await eventService.getAllEvents(req.query);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Events retrieved successfully",
    data: result,
  });
};

const getSingleEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Invalid event ID",
    });
  }
  const result = await eventService.getSingleEvent(id as string);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event retrieved successfully",
    data: result,
  });
};

const updateEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await eventService.updateEvent(
    id as string,
    req.body,
    req.user!.id,
  );
  if (result.rowCount === 0) {
    return sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "Event Not Found",
    });
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event updated successfully",
    data: result.rows[0],
  });
};

const deleteEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user_id = req.user!.id;
  const result = await eventService.deleteEvent(
    id as string,
    user_id as number,
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event deleted successfully",
    data: null,
  });
};

export const eventController = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
};
