# Meeting Room Booking System — REST API

Backend API for booking meeting rooms. Node.js + Express + MongoDB + Zod.

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/meeting_rooms_db
JWT_SECRET=your_own_random_string
JWT_EXPIRES_IN=1d
```

## Run

```bash
npm run dev
```

Server runs on `http://localhost:5000`.

## Project structure

```
src/
  config/db.js          → mongoose connection
  models/                → User, Room, Booking schemas
  services/bookingService.js → overlap check, room availability, delete rules
  controllers/            → request handlers (classes)
  validators/              → zod schemas
  middleware/               → auth, validate, error handler
  routes/
  server.js
```

Business rules (overlap check, room availability, delete restrictions) live in
`services/`, not inside the controllers, so they can be reused or tested on their own.

## Auth flow

1. `POST /users` — creates a user (this is registration, no token needed).
2. `POST /auth/login` — returns a JWT.
3. Every other route needs `Authorization: Bearer <token>`.
4. Bookings are always created under the logged-in user — there is no way to book on behalf of someone else.

## Sample requests

### Create a user
```
POST /users
Content-Type: application/json

{
  "name": "Ahmed",
  "email": "ahmed@example.com",
  "password": "123456"
}
```

### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "ahmed@example.com",
  "password": "123456"
}
```
Response:
```json
{ "token": "eyJhbGc...", "user": { "id": "...", "name": "Ahmed", "email": "..." } }
```

### Create a room
```
POST /rooms
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Room A",
  "capacity": 10,
  "location": "3rd floor",
  "isActive": true
}
```

### Get all rooms
```
GET /rooms
Authorization: Bearer <token>
```

### Update a room
```
PATCH /rooms/:id
Authorization: Bearer <token>
Content-Type: application/json

{ "capacity": 15 }
```

### Delete a room
```
DELETE /rooms/:id
Authorization: Bearer <token>
```
Fails with `409` if the room has bookings that haven't ended yet.

### Create a booking
```
POST /bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "roomId": "<room id>",
  "startTime": "2026-08-10T10:00:00.000Z",
  "endTime": "2026-08-10T11:00:00.000Z"
}
```
Fails with:
- `400` if endTime isn't after startTime
- `404` if the room doesn't exist
- `409` if the room is inactive
- `409` if the time overlaps an existing booking

### List bookings (optionally filtered)
```
GET /bookings
GET /bookings?roomId=<room id>
GET /bookings?userId=<user id>
Authorization: Bearer <token>
```

### Cancel a booking
```
DELETE /bookings/:id
Authorization: Bearer <token>
```

## Status codes used

| Code | Meaning |
|---|---|
| 201 | resource created |
| 200 | successful read/update |
| 204 | successful delete, no body |
| 400 | invalid input |
| 401 | missing/invalid token |
| 404 | resource not found |
| 409 | business rule violation (overlap, inactive room, room has bookings) |
