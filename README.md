# EventHive – Event Management & Ticket Booking API

EventHive is a RESTful API for managing events and booking tickets. It allows organizers to create and manage events, while attendees can explore events, book tickets, and manage their bookings.

## Live Deployment

- **Live API:** [https://event-hive-indol.vercel.app]
- **Health Check:** [https://event-hive-indol.vercel.app/api/v1/events]
- **Interview Video:** [Your interview video link]

## Technologies Used

- **Runtime:** Node.js
- **Backend:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL
- **Authentication:** JWT (JSON Web Token)
- **Password Hashing:** bcrypt
- **Validation:** Zod
- **Build Tool:** tsup

## Features

### Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization (Attendee and Organizer).
- Protected API endpoints.

### Event Management
- Create events as an organizer.
- Retrieve all available events.
- Retrieve event details by ID.
- Update and delete events.
- Manage event capacity and ticket availability.

### Ticket Booking
- Book tickets for available events.
- Calculate total booking prices automatically.
- Check ticket availability before booking.
- View personal booking history.
- Cancel bookings.

### Additional Features
- Centralized error handling.
- Request validation.
- PostgreSQL relational database.
- Health-check endpoint.

## Project Structure

```text
EventHive/
├── dist/
├── src/
│   ├── middleware/
│   │   └── error.middleware.ts
│   ├── modules/
│   │   ├── auth/
│   │   ├── event/
│   │   ├── booking/
│   │   └── health/
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

## Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (LTS)
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nishadinfo9/eventhive.git
```

### 2. Navigate to the Project

```bash
cd EventHive
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and configure the required variables.

```env
PORT=3000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secure_jwt_secret
```

See `.env.example` for the environment variable template.

### 5. Set Up the Database

Create a PostgreSQL database and execute the SQL statements from:

```text
src/config/db.ts
```

Make sure your database connection string is correctly configured in `.env`.

### 6. Run the Development Server

```bash
npm run dev
```

The development server will start with automatic restart enabled.

### 7. Build for Production

```bash
npm run build
```

### 8. Start the Production Server

```bash
npm start
```

The API will be available at:

```text
http://localhost:3000
```

## Environment Variables

Create a `.env.example` file:

```env
PORT=3000
DATABASE_URL=
JWT_SECRET=
```

**Note:** These variable names must match the names used in your application configuration.

---

# API Documentation

**Base URL**

```text
http://localhost:3000/api/v1
```

**Production URL**

```text
YOUR_DEPLOYED_API_URL/api/v1
```

## 1. Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Login user | Public |

### Register User

**POST** `/auth/register`

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "attendee"
}
```

Supported roles:
- `attendee`
- `organizer`

### Login User

**POST** `/auth/login`

Request body:

```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

Returns an authentication token for accessing protected endpoints.

---

## 2. Event Management APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/events` | Get all events | Public |
| GET | `/events/:id` | Get event by ID | Public |
| POST | `/events` | Create a new event | Organizer |
| PATCH | `/events/:id` | Update an event | Organizer |
| DELETE | `/events/:id` | Delete an event | Organizer |

### Create Event

**POST** `/events`

Authorization: Bearer Token

Request body:

```json
{
  "title": "Full Stack Web Development Workshop",
  "description": "A practical web development workshop.",
  "price": 500,
  "category": "workshop",
  "date": "2027-01-15T10:00:00.000Z",
  "location": "Dhaka, Bangladesh",
  "total_seats": 100,
  "available_seats": 100
}
```

Supported categories:
- `tech`
- `music`
- `workshop`

### Update Event

**PATCH** `/events/:id`

Authorization: Bearer Token

Request body (partial updates supported):

```json
{
  "title": "Updated Workshop Title",
  "price": 600,
  "total_seats": 120
}
```

### Get All Events

**GET** `/events`

Returns a list of available events and their details.

### Get Event Details

**GET** `/events/:id`

Returns details of a specific event.

### Delete Event

**DELETE** `/events/:id`

Authorization: Bearer Token

Deletes an event according to the application's authorization rules.

---

## 3. Booking APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/bookings` | Book event tickets | Attendee |
| GET | `/bookings` | Get user's bookings | Authenticated |
| PATCH | `/bookings/:id/cancel` | Cancel a booking | Authenticated |

### Create Booking

**POST** `/bookings`

Authorization: Bearer Token

Request body:

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

The server calculates the total price based on the event price and requested ticket quantity.

### Get My Bookings

**GET** `/bookings`

Authorization: Bearer Token

Returns the authenticated user's booking history.

### Cancel Booking

**PATCH** `/bookings/:id/cancel`

Authorization: Bearer Token

Cancels an existing booking according to the booking ownership and status rules.

---

## 4. Health Check API

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/health` | Check API availability | Public |

### Check Server Health

**GET** `/health`

Full URL:

```text
/api/v1/health
```

Example response:

```json
{
  "success": true,
  "message": "EventHive API is running",
  "timestamp": "2026-12-01T15:00:00.000Z",
  "uptime": 125.45
}
```

---

## Authentication

Protected endpoints require a JWT access token.

Include the token in the request header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## User Roles

| Role | Permissions |
|---|---|
| Attendee | Browse events, book tickets, view and cancel own bookings |
| Organizer | Create, manage and delete events |

Access to protected resources is controlled through authentication and role-based authorization.

## Error Handling

The API uses a centralized error-handling middleware.

Example error response:

```json
{
  "success": false,
  "message": "Something went wrong"
}
```

Common HTTP status codes:

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Bad request / validation error |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal server error |

## Database Design

The application uses PostgreSQL with relational tables.

### Users
Stores user information, credentials and roles.

### Events
Stores event information, pricing, categories, organizers and seat availability.

### Bookings
Stores ticket booking information, attendee details, total prices and booking statuses.

## Testing

You can test the API using Postman or any HTTP client.

For protected endpoints, include the JWT token in the Authorization header.

## Deployment

The application can be deployed to a Node.js-compatible hosting platform.

Production deployment steps:

1. Configure production environment variables.
2. Connect the PostgreSQL database.
3. Install project dependencies.
4. Run the production build.
5. Start the application using `npm start`.
6. Configure the hosting platform's health-check endpoint as `/api/v1/health`.

## Author

**Nishad Hasan**

- GitHub: https://github.com/nishadinfo9
- Portfolio: https://nishadhasan.vercel.app
- LinkedIn: https://www.linkedin.com/in/me-nishad-hasan/

---

**EventHive – Simplifying Event Management and Ticket Booking.**