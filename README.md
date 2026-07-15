
# CampusConnect Resolve

A full-stack MERN web application for campus grievance redressal and lost & found
management — built with React, Node.js, Express, MongoDB, and Socket.io.

Students raise complaints (Hostel, Mess, Academics, Infrastructure, Other), the
system automatically routes each one to the right staff member, both sides track
status in real time, and admins get a live analytics dashboard. A separate
Lost & Found board lets anyone post or claim items.

> For a full file-by-file explanation of how everything works (needed for your
> viva), read **DOCUMENTATION.md** in this same folder.

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (Vite), React Router, Tailwind CSS, Three.js, Recharts, Socket.io-client, Axios |
| Backend | Node.js, Express.js, JWT Authentication, Multer (file uploads), Socket.io |
| Database | MongoDB + Mongoose |

---

## Project structure

```
campusconnect-resolve/
├── backend/          → Express API server
│   ├── config/        → DB connection + Socket.io setup
│   ├── models/         → Mongoose schemas (User, Complaint, LostItem)
│   ├── middleware/    → auth, role-check, file upload, error handling
│   ├── controllers/   → business logic for each feature
│   ├── routes/         → maps URLs to controller functions
│   ├── seed.js          → one-time script to create admin + staff accounts
│   └── server.js       → entry point
│
└── frontend/          → React app
    └── src/
        ├── api/         → axios instance (talks to backend)
        ├── context/    → global state (logged-in user, live notifications)
        ├── components/ → reusable UI pieces (Navbar, cards, 3D hero, etc.)
        └── pages/      → one file per screen/route
```

---

## Setup instructions (the only things left to do)

You need **Node.js** (v18+) and either a local **MongoDB** install or a free
**MongoDB Atlas** cluster. Everything else is already built.

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set `MONGO_URI` to your database connection string:
- Local Mongo running on your machine: leave it as `mongodb://127.0.0.1:27017/campusconnect`
- MongoDB Atlas (free cloud database): paste the connection string Atlas gives you,
  replacing `<username>` and `<password>`

Also change `JWT_SECRET` to any random string (this signs your login tokens).

Then create demo accounts (one admin + one staff member per department, so
complaint auto-routing has someone to assign to):

```bash
node seed.js
```

This prints a list of ready-to-use logins, for example:
```
admin@campus.edu / admin123
hostel.staff@campus.edu / staff123
```

Start the server:
```bash
npm run dev
```
It should print `MongoDB connected` and `Server running on port 5000`.

### 2. Frontend

In a **second terminal**:
```bash
cd frontend
npm install
npm run dev
```Github
Open the URL it prints (usually `http://localhost:5173`).

### 3. Try it out

1. Register a new student account from the homepage.
2. Raise a complaint — pick a category, e.g. "Hostel".
3. Log out, log in as `hostel.staff@campus.edu` (password `staff123`) — you'll
   see that complaint waiting for you, auto-assigned.
4. Move it through "In Review" → "Resolved" (attach a note/photo when resolving).
5. Log back in as the student — you'll see a live notification pop up (Socket.io),
   and you can now rate the resolution.
6. Log in as `admin@campus.edu` (password `admin123`) to see the analytics dashboard.

---

## Notes for your submission

- The `backend/uploads/` folder stores complaint proof photos and lost & found
  images. It's created empty on purpose (`.gitkeep`) — it fills up as you use the app.
- `.env` is intentionally **not** included (it holds secrets) — you must create it
  from `.env.example` as shown above.
- Admin accounts are only created via `seed.js`, not through the public register
  form — this is a deliberate security choice, explained in DOCUMENTATION.md.
=======
# campusConnect-Resolve
>>>>>>> 03e29d801b6955e04ac9c186c7084cfc7a504123
