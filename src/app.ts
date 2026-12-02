import cors from "cors";
import express, { type Request, type Response } from "express";
import globalErrorHandler from "./middleware/globalErrorHandler";
import { authRoute } from "./modules/auth/auth.route";
import { bookingRoute } from "./modules/booking/booking.route";
import { eventRoute } from "./modules/event/event.route";
import sendResponse from "./utils/sendResponse";

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:8000",
    "https://event-management-api-tawny.vercel.app",
  ],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth/", authRoute);
app.use("/api/v1/events", eventRoute);
app.use("/api/v1/bookings", bookingRoute);

app.get("/", (req: Request, res: Response) => {
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event hive server running",
  });
});

app.use(globalErrorHandler);

export default app;
