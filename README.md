# EventHive – Event Management API

A RESTful backend API for managing events, booking tickets, and handling user authentication with role-based access control.

## 🔗 Live Links

- **Live API:** https://event-management-psi-jade.vercel.app/
- **GitHub Repository:** https://github.com/mirazul-dev/event-management-api
- **Technical Interview Video:** [Watch Interview Video](https://drive.google.com/drive/folders/1CQCV_MlEBPADeJGQ1ezz4xA9ULudDNcY)

## 📖 Project Overview

EventHive is an event management and ticket booking backend application built with Node.js, Express.js, TypeScript, and PostgreSQL.

It allows users to register and log in, browse and search events, book tickets, and manage their bookings.

The application supports two user roles: **Attendee** and **Organizer**. Organizers can create, update, and delete their own events, while attendees can browse events and book tickets.

The API also handles seat availability, booking cancellation, ownership verification, and role-based permissions.

## ✨ Key Features

- User registration and login with secure password hashing.
- JWT-based authentication and role-based authorization.
- Two user roles: Attendee and Organizer.
- Create, read, update, and delete events.
- Search events by title and description.
- Book event tickets with automatic price calculation.
- Automatic seat availability management.
- View personal booking history.
- Cancel bookings and restore available seats.
- Prevent organizers from booking their own events.
- Prevent event deletion when confirmed bookings exist.
- Request validation using Zod.
- Centralized error handling.
- PostgreSQL database with parameterized SQL queries.

## 🛠️ Technologies Used

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| Node.js      | JavaScript runtime             |
| TypeScript   | Type safety                    |
| Express.js 5 | Backend framework              |
| PostgreSQL   | Relational database            |
| pg (Pool)    | Database connection management |
| JWT          | Authentication                 |
| bcrypt       | Password hashing               |
| Zod          | Request validation             |
| dotenv       | Environment configuration      |
| tsup         | Production build               |

## 🏗️ Project Architecture

The application follows a modular and layered architecture to keep the code organized, maintainable, and scalable.

```text
src/
├── config/
│   ├── db.ts
│   └── env.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   ├── validateRequest.ts
│   └── globalErrorHandler.ts
│
├── modules/
│   ├── auth/
│   │   ├── auth.route.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.repository.ts
│   │   └── auth.validation.ts
│   │
│   ├── event/
│   │   ├── event.route.ts
│   │   ├── event.controller.ts
│   │   ├── event.service.ts
│   │   ├── event.repository.ts
│   │   └── event.validation.ts
│   │
│   └── booking/
│       ├── booking.route.ts
│       ├── booking.controller.ts
│       ├── booking.service.ts
│       ├── booking.repository.ts
│       └── booking.validation.ts
│
├── types/
├── utils/
├── app.ts
└── server.ts

schema.sql
```

### Request Flow

```text
Client Request
      ↓
    Route
      ↓
  Middleware
      ↓
  Controller
      ↓
   Service
      ↓
 Repository
      ↓
 PostgreSQL
```

Each layer has a separate responsibility, making the application easier to maintain and extend.

## 👥 User Roles & Permissions

| Feature             | Attendee | Organizer |
| ------------------- | :------: | :-------: |
| Register & Login    |    ✅    |    ✅     |
| View All Events     |    ✅    |    ✅     |
| Search Events       |    ✅    |    ✅     |
| View Single Event   |    ✅    |    ✅     |
| Create Events       |    ❌    |    ✅     |
| Update Own Events   |    ❌    |    ✅     |
| Delete Own Events   |    ❌    |    ✅     |
| Book Tickets        |    ✅    |   ✅\*    |
| View Own Bookings   |    ✅    |    ✅     |
| Cancel Own Bookings |    ✅    |    ✅     |

_Organizers cannot book tickets for their own events._

## 🔐 Authentication & Authorization

EventHive uses JSON Web Tokens (JWT) to authenticate users.

- Passwords are hashed using bcrypt before storing them in the database.
- After successful login, users receive a JWT containing their user ID and role.
- Protected routes require a valid JWT in the Authorization header.
- Role-based middleware restricts access to specific operations.
- Resource ownership is verified before updating or deleting events and cancelling bookings.

**Authorization Header:**

```http
Authorization: Bearer <JWT_TOKEN>
```

The API also supports sending the token without the `Bearer` prefix.

## 🌐 API Documentation

**Base URL:**

```text
https://event-management-psi-jade.vercel.app/api/v1
```

### 1. Authentication APIs

| Method | Endpoint       | Access | Description           |
| ------ | -------------- | ------ | --------------------- |
| POST   | `/auth/signup` | Public | Register a new user   |
| POST   | `/auth/login`  | Public | Login and receive JWT |

### 2. Event APIs

| Method | Endpoint      | Access      | Description        |
| ------ | ------------- | ----------- | ------------------ |
| POST   | `/events`     | Organizer   | Create a new event |
| GET    | `/events`     | Public      | Get all events     |
| GET    | `/events/:id` | Public      | Get a single event |
| PATCH  | `/events/:id` | Event Owner | Update an event    |
| DELETE | `/events/:id` | Event Owner | Delete an event    |

**Search Events:**

```http
GET /events?search=TypeScript
```

Searches event titles and descriptions using case-insensitive partial matching.

### 3. Booking APIs

| Method | Endpoint               | Access        | Description                  |
| ------ | ---------------------- | ------------- | ---------------------------- |
| POST   | `/bookings`            | Authenticated | Book event tickets           |
| GET    | `/bookings`            | Authenticated | Get personal booking history |
| PATCH  | `/bookings/:id/cancel` | Booking Owner | Cancel a booking             |

### Example Request Bodies

**User Registration**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "attendee"
}
```

**User Login**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Create Event**

```json
{
  "title": "TypeScript Workshop",
  "description": "Learn advanced TypeScript concepts.",
  "category": "tech",
  "date": "2027-01-15T10:00:00.000Z",
  "location": "Dhaka",
  "total_seats": 50,
  "price": 1500
}
```

**Book Tickets**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

### Standard API Response

Successful response:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": []
}
```

## 🗄️ Database Structure

The application uses PostgreSQL with three relational tables.

### Users

Stores user information, hashed passwords, and roles.

### Events

Stores event information, seat capacity, pricing, and organizer references.

### Bookings

Stores ticket reservations, attendee references, total prices, and booking statuses.

Database relationships:

- One user can organize multiple events.
- One user can create multiple bookings.
- One event can have multiple bookings.

Database constraints and foreign keys help maintain data integrity.

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/mirazul-dev/event-management-api.git
```

### 2. Navigate to the Project

```bash
cd event-management-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and configure the required environment variables.

See `.env.example` for the required configuration.

### 5. Configure PostgreSQL

Create a PostgreSQL database and provide its connection string in the `.env` file.

The application automatically executes `schema.sql` during server startup to initialize the database tables.

### 6. Run in Development Mode

```bash
npm run dev
```

### 7. Build for Production

```bash
npm run build
```

### 8. Start the Production Server

```bash
npm start
```

## 🔑 Environment Variables

| Variable         | Description                                 |
| ---------------- | ------------------------------------------- |
| `PORT`           | Server port                                 |
| `DATABASE_URL`   | PostgreSQL connection string                |
| `JWT_SECRET`     | Secret key for JWT signing and verification |
| `JWT_EXPIRES_IN` | JWT expiration duration                     |

## 🎤 Technical Interview

As part of the assignment, I recorded a technical interview explaining backend concepts and implementation details.

**[Watch Technical Interview Video](https://drive.google.com/drive/folders/1CQCV_MlEBPADeJGQ1ezz4xA9ULudDNcY)**

## 👨‍💻 Author

**Mirazul Islam**

- GitHub: https://github.com/mirazul-dev

---

If you find this project useful, feel free to explore the repository and its implementation.
