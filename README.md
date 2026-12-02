# Event Management API

A RESTful API for managing events and bookings. Users can create accounts, log in, explore events, and book tickets. Organizers can create and manage their events.

This project is built with Node.js, Express.js, TypeScript, and PostgreSQL.

## Features

### Authentication

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Two user roles: `attendee` and `organizer`.

### Event Management

- Create new events (organizer only).
- Get all events.
- Search events by title and description.
- Filter events by location.
- Get details of a single event.
- Track total and available seats.
- Connect events with their organizers.

### Booking Management

- Book tickets for events.
- Check available seats before booking.
- Calculate the total booking price.
- Prevent users from booking more tickets than available.
- Cancel bookings.
- Automatically update available seats after booking cancellation.
- Only booking owners can cancel their bookings.

### Security and Validation

- Validate request data using Zod.
- Protect private routes using JWT.
- Check user roles before allowing access.
- Use parameterized SQL queries to prevent SQL injection.
- Handle errors with custom error handling middleware.

## Technologies Used

| Technology | Purpose               |
| ---------- | --------------------- |
| Node.js    | JavaScript runtime    |
| Express.js | Backend framework     |
| TypeScript | Type safety           |
| PostgreSQL | Database              |
| pg         | PostgreSQL connection |
| JWT        | Authentication        |
| bcrypt     | Password hashing      |
| Zod        | Data validation       |
| dotenv     | Environment variables |
| tsx        | Development server    |
| tsup       | Build tool            |

## Project Structure

```text
event-management-api/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.repository.ts
│   │   │   └── auth.route.ts
│   │   │
│   │   ├── event/
│   │   │   ├── event.controller.ts
│   │   │   ├── event.service.ts
│   │   │   ├── event.repository.ts
│   │   │   └── event.route.ts
│   │   │
│   │   └── booking/
│   │       ├── booking.controller.ts
│   │       ├── booking.service.ts
│   │       ├── booking.repository.ts
│   │       └── booking.route.ts
│   │
│   ├── utils/
│   │
│   ├── app.ts
│   └── server.ts
│
├── schema.sql
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mirazul-dev/event-management-api.git
```

### 2. Go to the Project Folder

```bash
cd event-management-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Setup Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
PORT=8000

DATABASE_URL=your_postgresql_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Replace the database connection string and JWT secret with your own values.

### 5. Setup PostgreSQL Database

Create a PostgreSQL database and run the SQL commands from `schema.sql` to create the required tables.

You can use the following command:

```bash
psql -U postgres -d your_database_name -f schema.sql
```

Make sure your `DATABASE_URL` points to the correct database.

### 6. Run the Project

For development:

```bash
npm run dev
```

For production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

The server will run on:

```text
http://localhost:8000
```

## API Endpoints

Base URL:

```text
http://localhost:8000/api/v1
```

### Authentication

| Method | Endpoint       | Description         | Access |
| ------ | -------------- | ------------------- | ------ |
| POST   | `/auth/signup` | Register a new user | Public |
| POST   | `/auth/login`  | Login to account    | Public |

### Events

| Method | Endpoint      | Description              | Access    |
| ------ | ------------- | ------------------------ | --------- |
| POST   | `/events`     | Create a new event       | Organizer |
| GET    | `/events`     | Get all events           | Public    |
| GET    | `/events/:id` | Get single event details | Public    |

**Event Search Examples**

```text
GET /api/v1/events?search=TypeScript

GET /api/v1/events?location=Dhaka
```

### Bookings

| Method | Endpoint               | Description          | Access        |
| ------ | ---------------------- | -------------------- | ------------- |
| POST   | `/bookings`            | Create a new booking | Authenticated |
| PATCH  | `/bookings/:id/cancel` | Cancel a booking     | Booking Owner |

**Note:** Protected endpoints require a JWT token in the Authorization header.

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## User Roles

The application has two types of users:

**1. Attendee**

- Register and log in.
- View available events.
- Search for events.
- Book event tickets.
- Cancel their own bookings.

**2. Organizer**

- Register and log in.
- Create new events.
- Manage their event activities.

## Database Tables

The application uses three main PostgreSQL tables.

**Users**

- Stores user information.
- Stores hashed passwords.
- Stores user roles.

**Events**

- Stores event information.
- Tracks total seats and available seats.
- Connects each event with its organizer.

**Bookings**

- Stores booking information.
- Tracks the number of tickets booked.
- Stores total booking price and booking status.
- Connects bookings with events and attendees.

## Project Architecture

This project follows a modular and layered architecture.

```text
Route → Controller → Service → Repository → Database
```

- **Route:** Defines API endpoints.
- **Controller:** Handles requests and responses.
- **Service:** Handles business logic.
- **Repository:** Handles database queries.
- **Database:** Stores application data.

This structure keeps the code organized, readable, and easier to maintain.

## Author

**Mirazul Islam**

- GitHub: [@mirazul-dev](https://github.com/mirazul-dev)

---

If you find this project useful, feel free to give it a star on GitHub!
