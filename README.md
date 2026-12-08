# SwiftParcel Courier Booking & Tracking System

**ITUE301: Advanced Web Development Frameworks — Set A**

A full-stack courier booking and parcel tracking platform built with **React (Vite)**, **Express.js**, and **MongoDB (Mongoose)** featuring JWT authentication, role-based access control, in-memory caching (`node-cache`), and event-driven background notifications (`EventEmitter`).

---

## Project Structure

- `/backend` — Express REST API, Mongoose schemas, middleware pipeline, `node-cache`, and `EventEmitter` notification listener.
- `/frontend` — React (Vite) SPA with `AuthContext`, protected routes, `ParcelCard`, and lazy-loaded `AgentPanel`.

---

## Setup & Run Instructions

### 1. MongoDB Atlas Setup
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user (username & password) under **Database Access**.
3. Under **Network Access**, allow your current IP address (or `0.0.0.0/0` for exam testing).
4. Click **Connect → Drivers**, copy the connection string, and paste it into `backend/.env` as `MONGO_URI`.

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env and set MONGO_URI, JWT_SECRET, and PORT=5000
npm install
npm run seed    # Seeds 4 hubs (1 non-operational) and a default agent account
npm start       # Or: node server.js
```

### 3. Frontend Setup
```bash
cd frontend
cp .env.example .env
# Ensure VITE_API_URL=http://localhost:5000/api/v1
npm install
npm run dev
```

---

## Richardson Maturity Model (Task 3)

Our Express REST API reaches **Level 2** of the Richardson Maturity Model. It models domain entities as distinct resource URIs (`/api/v1/hubs`, `/api/v1/parcels`, `/api/v1/parcels/:id/cancel`) and uses appropriate HTTP methods (`GET`, `POST`, `PATCH`) along with semantic HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing Level 3 HATEOAS hypermedia controls.

---

## Lazy Loading Bundle Evidence (Task 2)

Measured using `npm run build` (`vite build`) in `/frontend`:

| Build Mode | Main JS Bundle (`dist/assets/index-*.js`) | Separate `AgentPanel` Chunk |
| :--- | :--- | :--- |
| Before Lazy Loading | `274.07 kB` (gzip: `86.60 kB`) | None |
| After Lazy Loading (`React.lazy` + `Suspense`) | `274.77 kB` (gzip: `86.97 kB`) | `0.68 kB` (gzip: `0.42 kB`) |

---

## Cache Response-Time Evidence (Task 5b)

Measured for `GET /api/v1/hubs` (3 cache `MISS` requests after cache invalidation and 3 cache `HIT` requests):

| Request # | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| :--- | :--- | :--- |
| 1 | `13.01 ms` | `0.43 ms` |
| 2 | `13.93 ms` | `0.39 ms` |
| 3 | `13.07 ms` | `0.43 ms` |
| **Average** | **`13.34 ms`** | **`0.42 ms`** |

*Interpretation:* Cache HIT responses are significantly faster than cache MISS responses because `node-cache` serves the serialized hub list directly from server RAM, avoiding a round-trip network query to MongoDB Atlas.

---

## Scaling Analysis (Task 5d)

When running 3 backend instances behind a load balancer, each instance maintains its own isolated in-memory `node-cache`, causing cache inconsistency (invalidating `hubs:all` on one instance leaves stale data on the other two) and duplicate DB misses. Similarly, an in-process `EventEmitter` only delivers events within the same Node.js process, so if an instance crashes or restarts, pending background notifications are lost and cannot be picked up by other workers. To achieve true stateless service design—where any instance can handle any request—replace `node-cache` with a shared distributed cache like **Redis**, and replace the in-process `EventEmitter` with a durable message broker/queue such as **RabbitMQ**, **Redis Streams/BullMQ**, or **Kafka**.
