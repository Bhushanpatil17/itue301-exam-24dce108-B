# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 — Advanced Web Development Frameworks (Set A)  
**Student:** Bhushan Patil (`24dce108`, Batch B, CE, DEPSTAR)  
**Repository:** `itue301-exam-24dce108-B`

---

## Folder Structure

```text
├── .env.example
├── .gitignore
├── README.md
├── backend/
│   ├── events/parcelEvents.js
│   ├── listeners/notificationListener.js
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/cache.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/AuthContext.jsx
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── package.json
    └── vite.config.js
```

---

## MongoDB Setup & Seeding

1. Start your local MongoDB service (`mongodb://127.0.0.1:27017/swiftparcel`).
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
3. Seed sample hubs and demo accounts:
   ```bash
   cd backend
   npm install
   npm run seed
   ```
   **Seeded Accounts:**
   - Customer: `bhushan@swiftparcel.in` / `password123`
   - Agent: `agent@swiftparcel.in` / `password123`

---

## Running the Project

### Backend
```bash
cd backend
npm install
npm start        # or: node server.js
```
Runs at `http://localhost:5000`.

### Frontend
1. Copy `frontend/.env.example` to `frontend/.env` (`VITE_API_URL=http://localhost:5000/api/v1`).
2. Start the Vite dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## Task 2: Lazy Loading Bundle Size Comparison

Measured using `npm run build` (`vite build`) in `/frontend`:

| Build State | Main JS Bundle (`index-*.js`) | Separate `AgentPanel` Chunk |
| --- | --- | --- |
| Before `React.lazy` | 174.42 kB (gzip: 56.41 kB) | None |
| After `React.lazy` + `Suspense` | 175.27 kB (gzip: 56.82 kB) | `AgentPanel-BUo-sUyC.js` — 0.42 kB (gzip: 0.29 kB) |

---

## Task 3: Richardson Maturity Model Level

This API reaches **Level 2** of the Richardson Maturity Model. It exposes distinct resource URIs (`/api/v1/hubs`, `/api/v1/parcels`, `/api/v1/parcels/:id/cancel`) and uses proper HTTP verbs (`GET`, `POST`, `PATCH`) along with semantic HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing HATEOAS hypermedia links (Level 3).

---

## Task 5(b): `GET /api/v1/hubs` Cache Response-Time Measurements

| Request # | Cache `MISS` (ms) | Cache `HIT` (ms) |
| --- | --- | --- |
| 1 | 16.20 | 3.09 |
| 2 | 7.31 | 2.51 |
| 3 | 4.23 | 1.26 |
| **Average** | **9.25 ms** | **2.29 ms** |

**Interpretation:** Cache `HIT` responses are roughly 4× faster than `MISS` responses because serving the hubs list from in-memory `node-cache` avoids a MongoDB query and network/deserialization round-trip.

---

## Task 5(d): Scaling Analysis (3 Backend Instances Behind a Load Balancer)

With 3 stateless backend instances behind a load balancer, `node-cache` breaks cache consistency because each instance keeps its own isolated in-memory cache—an agent invalidating `hubs:all` on Instance 1 leaves stale data on Instances 2 and 3. Similarly, an in-process `EventEmitter` only notifies listeners inside the single Node.js process that emitted the event, and pending `setTimeout` jobs are lost if that instance restarts. To maintain **stateless service design**, replace `node-cache` with a shared distributed cache like **Redis**, and replace the in-process `EventEmitter` with a persistent message broker/queue such as **BullMQ (Redis)** or **RabbitMQ** so any instance can publish and process events reliably.
