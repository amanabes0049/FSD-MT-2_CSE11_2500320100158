# FSD-MT-2_CSE11_2500320100158

Hotel Room Booking Management System using React, Express and MongoDB.

## Start

Start MongoDB, then open two terminals in this project:

1. In `backend`, run `npm install` and `npm run dev`. The default API port is 5000. Configure `MONGODB_URI` and `PORT` in `.env` if needed.
2. In `frontend`, run `npm install` and `npm run dev`. Open the URL printed by Vite.

## Modules

- Rooms: create, list, retrieve, update and delete at `/api/rooms`.
- Customers: create, list, retrieve, update and delete at `/api/customers`.
- Bookings: POST or GET `/api/bookings`, GET `/api/bookings/:id`, GET `/api/bookings/customer/:customerId`, PUT `/api/bookings/:id/cancel`.

Booking requests contain `customerId`, `roomId`, `checkInDate`, `checkOutDate`, and `numberOfGuests`. The API calculates the total and validates room status, capacity and overlapping dates. Customers and rooms with booking history cannot be deleted.
