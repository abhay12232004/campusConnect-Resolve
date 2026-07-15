# DOCUMENTATION — CampusConnect Resolve

This file explains **what every file does and why it exists**, in plain language,
so you can confidently answer any question your teacher asks in the viva.
Read this top to bottom once — the order follows how a request actually flows
through the app.

---

## 1. The big picture

This is a **MERN stack** app split into two independent projects that talk to
each other over HTTP + WebSockets:

```
┌─────────────────────┐        HTTP (REST API, JSON)       ┌─────────────────────┐
│                      │ ───────────────────────────────►  │                      │
│   FRONTEND (React)   │                                     │  BACKEND (Express)   │
│   localhost:5173      │ ◄───────────────────────────────  │  localhost:5000       │
│                      │        WebSocket (Socket.io)        │                      │
└─────────────────────┘                                     └──────────┬───────────┘
                                                                          │ Mongoose (ODM)
                                                                          ▼
                                                              ┌──────────────────────┐
                                                              │   MongoDB database     │
                                                              └──────────────────────┘
```

- **Frontend** never talks to MongoDB directly. It only calls the backend's API.
- **Backend** never renders any HTML/UI. It only returns JSON and serves uploaded images.
- **MongoDB** stores everything as documents (like JSON objects) inside collections
  (like tables): `users`, `complaints`, `lostitems`.

**Why split like this (MERN)?** Separation of concerns — the same backend API
could later serve a mobile app too, without rewriting any logic. It also mirrors
how real companies structure projects, which is exactly what a viva panel expects.

---

## 2. Backend — file by file

### `backend/server.js` — the entry point
This is the file that actually starts everything. In order, it:
1. Loads `.env` variables (`dotenv.config()`)
2. Connects to MongoDB (`connectDB()`)
3. Creates the Express app, adds middleware (CORS, JSON body parsing)
4. Serves the `/uploads` folder as static files (so `<img src="http://localhost:5000/uploads/xyz.jpg">` works)
5. Mounts all route files under `/api/...`
6. Wraps Express in a raw Node `http.Server` and attaches Socket.io to it
   (Socket.io needs the raw server, not just the Express app, to work)
7. Starts listening on port 5000

**Likely viva question:** *"Why create `http.createServer(app)` instead of just `app.listen()`?"*
Answer: Because Socket.io (real-time notifications) needs direct access to the
underlying HTTP server to upgrade connections to WebSocket. `app.listen()` does
this internally but hides the server object we need to pass to Socket.io.

### `backend/config/db.js`
One function, `connectDB()`, that opens the Mongoose connection to MongoDB using
the `MONGO_URI` from `.env`. If it fails, it exits the process — the app is
useless without a database.

### `backend/config/socket.js`
Sets up Socket.io. Keeps an in-memory `Map` of `userId → socketId`, built as
users connect (`socket.on("register", userId)`, sent by the frontend right after
login). This lets the backend send a notification to **one specific user**
(e.g. "your complaint was resolved") instead of broadcasting to everyone.
`sendNotification(userId, payload)` is imported and called from controllers.

### `backend/models/` — the database schema (Mongoose)
Mongoose models define the **shape** of each document and add validation.

- **`User.js`** — one collection stores three roles: `student`, `staff`, `admin`
  (a `role` enum field tells them apart, instead of three separate collections).
  Passwords are **never stored in plain text**: a `pre("save")` hook runs
  automatically before every save and hashes the password with `bcrypt`.
  `matchPassword()` is used at login to compare the typed password against the hash.

- **`Complaint.js`** — one complaint. Key fields: `student` (who raised it),
  `category`, `assignedTo` (which staff member), `status` (`Pending` →
  `In Review` → `Resolved`), `timeline` (an array that logs every status
  change with a timestamp — this is what powers the "track status" feature),
  and `rating`/`feedback` (filled in by the student after resolution).

- **`LostItem.js`** — one Lost & Found post. `type` is either `"lost"` or
  `"found"`; both share the same schema so filtering/browsing is simple.

**Likely viva question:** *"Why one User collection with a role field, instead of
separate Student/Staff/Admin collections?"*
Answer: All three share the same core fields (name, email, password) and the
same login flow. A shared collection avoids duplicating that logic three times,
and the app can be very sure a user has exactly one role by using a single field.

### `backend/middleware/`
Middleware = functions that run **before** the actual controller, usually to
check something.

- **`authMiddleware.js` (`protect`)** — reads the JWT from the
  `Authorization: Bearer <token>` header, verifies it's valid and not expired,
  looks up the matching user in MongoDB, and attaches it as `req.user`. Every
  route after this can now trust `req.user` is a real, logged-in person.

- **`roleMiddleware.js` (`allowRoles`)** — a "middleware factory": calling
  `allowRoles("admin")` returns a middleware that blocks anyone whose
  `req.user.role` isn't `"admin"`. Must run **after** `protect`, since it needs
  `req.user` to already exist.

- **`uploadMiddleware.js`** — configures **Multer** to accept image uploads
  (complaint proof photos, lost & found images), save them into `backend/uploads/`
  with a unique filename (so two people uploading `photo.jpg` don't overwrite
  each other), and reject anything that isn't a jpg/png/webp or is over 5MB.

- **`errorMiddleware.js`** — catches any error thrown in a route (via `next(error)`)
  and returns it as clean JSON instead of crashing the server or returning an
  HTML stack trace. Must be registered **last** in `server.js`.

### `backend/controllers/` — the actual business logic
Controllers are where the real work happens. Routes just point a URL at one of
these functions.

- **`authController.js`** — `registerUser` (hashes password via the model,
  returns a JWT), `loginUser` (checks email + password, returns a JWT),
  `getProfile` (returns `req.user`, set by the `protect` middleware).

- **`complaintController.js`** — the heart of the app:
  - `createComplaint`: saves the complaint, then calls a private helper
    `findStaffForCategory()` which finds all staff in that department and
    picks whichever one currently has the **fewest open (non-Resolved) complaints**
    — a simple load-balancing rule so one staff member doesn't get overloaded.
    Then it sends a real-time Socket.io notification to that staff member.
  - `getMyComplaints` / `getAssignedComplaints` / `getAllComplaints`: same idea,
    filtered by student / staff / everyone (admin), respectively.
  - `updateStatus`: staff moves a complaint forward. Every change is pushed into
    the `timeline` array, and the student gets a live notification.
  - `addFeedback`: student rates a resolved complaint. Blocked unless the
    complaint belongs to them and is already `Resolved`.

- **`lostFoundController.js`** — CRUD for the Lost & Found board: create a post,
  list open posts (with optional `?type=` / `?category=` filters), mark a post
  `Claimed`.

- **`analyticsController.js`** — `getOverview` uses MongoDB's **aggregation
  pipeline** (`$group`, `$avg`, `$match`) to compute counts, category breakdown,
  and average resolution time **inside the database**, rather than pulling every
  document into Node.js and looping over them in JavaScript. This is the kind of
  detail that impresses in a viva — it shows you understand why aggregation
  exists (performance, at scale).

### `backend/routes/`
Thin files that just map a URL + HTTP verb to a controller function, with the
right middleware stacked in front. Example, from `complaintRoutes.js`:
```js
router.post("/", protect, allowRoles("student"), upload.single("proofImage"), createComplaint);
```
Reading left to right: "when a POST request hits `/api/complaints`, first check
the user is logged in (`protect`), then check they're a student (`allowRoles`),
then process any uploaded image (`upload.single`), then finally run `createComplaint`."

### `backend/seed.js`
Not part of the running server — a one-time script you run manually
(`node seed.js`) to create the initial admin account and one staff account per
department. **Why isn't there a "become admin" option on the register page?**
Because letting anyone register as admin from a public form would be a serious
security hole in a real system — admin accounts should always be created by
whoever already has admin access (or, for a student project, seeded once
directly in the database). This is a deliberate design choice worth mentioning
in your viva.

### `backend/utils/generateToken.js`
One function: takes a user's MongoDB `_id` and signs it into a JWT that expires
in 7 days. Used right after successful register/login.

---

## 3. Frontend — file by file

### `frontend/src/main.jsx`
The real entry point. Mounts `<App />` into the page and wraps it in
`<BrowserRouter>` so `react-router-dom` (page navigation without full reloads)
works everywhere.

### `frontend/src/App.jsx`
Defines every **route** (URL → page component) and wraps the whole app in
`AuthProvider` and `SocketProvider` so any page can access the logged-in user
or live notifications. `ProtectedRoute` guards pages that need login (and
optionally a specific role, e.g. only `admin` can see `/admin`).

### `frontend/src/api/axios.js`
One shared Axios instance instead of importing `axios` fresh in every file.
An **interceptor** automatically attaches the saved JWT to the
`Authorization` header of every outgoing request, so you never have to
remember to do it manually in each page.

### `frontend/src/context/AuthContext.jsx`
React's Context API used as **global state** for "who is logged in right now."
Stores the user in both React state (for instant UI updates) and
`localStorage` (so refreshing the page doesn't log you out). Exposes
`login()`, `register()`, `logout()` through the custom hook `useAuth()`.

### `frontend/src/context/SocketContext.jsx`
Opens **one** Socket.io connection for the whole app (not one per component).
On connect, it tells the backend "this socket belongs to user X"
(`socket.emit("register", user._id)`), so the backend's `sendNotification()`
can target it. Any component can read the live `notifications` array via
`useSocket()` — this is what powers the bell icon in the Navbar.

### `frontend/src/components/`
- **`ThreeHero.jsx`** — the **only** file using Three.js in the whole app,
  deliberately isolated here. Renders a rotating wireframe icosahedron (the
  "resolved core") with ~26 small glowing nodes orbiting around it, each
  connected to the center by a thin line — a visual metaphor for "many
  scattered campus issues, all tracked back to one resolution point." Mounted
  **only** on the homepage.
- **`Navbar.jsx`** — top bar shown on every page; changes its links based on
  whether someone is logged in and what role they have.
- **`ProtectedRoute.jsx`** — redirects to `/login` if nobody's logged in, or to
  the user's own dashboard if they try to visit a page for a different role.
- **`ComplaintCard.jsx`** / **`StatusBadge.jsx`** — small reusable UI pieces
  used across the student, staff, and admin views so the complaint layout stays
  consistent everywhere instead of being copy-pasted three times.

### `frontend/src/pages/`
One file per screen. Notable ones:
- **`Home.jsx`** — public landing page, the only page with the 3D hero.
- **`Login.jsx`** / **`Register.jsx`** — deliberately plain and distraction-free.
- **`NewComplaint.jsx`** — submits a complaint using `FormData` (not plain JSON)
  because it may include an image file — the backend route expects
  `multipart/form-data`.
- **`MyComplaints.jsx`** — student's own complaints, with an inline star-rating
  form that appears once a complaint is `Resolved`.
- **`StaffDashboard.jsx`** — complaints assigned to the logged-in staff member,
  with buttons to advance the status and a small form to attach a resolution
  note/photo when marking something `Resolved`.
- **`AdminDashboard.jsx`** — pulls `/api/analytics/overview` and renders it with
  **Recharts** (a bar chart of complaints by category, a pie chart of category
  share), plus a full list of every complaint in the system.
- **`LostFound.jsx`** — shared board for posting/browsing/claiming lost & found items.

---

## 4. Authentication flow (likely viva question)

1. User submits the login form → frontend calls `POST /api/auth/login`.
2. Backend checks the email exists and `bcrypt.compare()`s the password against
   the stored hash.
3. If correct, backend signs a **JWT** containing the user's `_id` and sends it
   back along with basic profile info.
4. Frontend saves this in `localStorage` (via `AuthContext`).
5. Every future API request automatically attaches
   `Authorization: Bearer <token>` (via the Axios interceptor).
6. On the backend, the `protect` middleware verifies that token on every
   protected route and looks the user back up from the database.

**Why JWT instead of sessions?** No server-side session storage needed — the
token itself carries the identity, verified with a signature, which fits a
stateless REST API well.

## 5. Real-time notification flow (Socket.io)

1. On login, the frontend opens a Socket.io connection and emits
   `register` with the user's ID.
2. The backend stores `userId → socketId` in a Map.
3. When a complaint's status changes (`updateStatus` in the controller), the
   backend calls `sendNotification(studentId, payload)`, which looks up that
   student's `socketId` and emits an event **only to them**.
4. The frontend's `SocketContext` is listening for that event and adds it to
   the `notifications` array, which the Navbar bell icon displays.

## 6. Complaint auto-routing logic (likely viva question)

When a student submits a complaint with category `"Hostel"`, the backend:
1. Finds every user with `role: "staff"` and `department: "Hostel"`.
2. Counts how many currently-open (`status != "Resolved"`) complaints each of
   them already has.
3. Assigns the new complaint to whoever has the fewest — simple load balancing,
   so one staff member never gets stuck with everything.

---

## 7. API endpoint reference

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create a student or staff account |
| POST | `/api/auth/login` | Public | Log in, get a JWT |
| GET | `/api/auth/me` | Logged in | Get your own profile |
| POST | `/api/complaints` | Student | Submit a new complaint (+ optional image) |
| GET | `/api/complaints/mine` | Student | List your own complaints |
| GET | `/api/complaints/assigned` | Staff | List complaints assigned to you |
| GET | `/api/complaints` | Admin | List every complaint |
| PUT | `/api/complaints/:id/status` | Staff/Admin | Advance status (+ optional resolution photo) |
| PUT | `/api/complaints/:id/feedback` | Student | Rate a resolved complaint |
| POST | `/api/lostfound` | Logged in | Post a lost/found item |
| GET | `/api/lostfound` | Logged in | Browse open posts |
| GET | `/api/lostfound/mine` | Logged in | Your own posts |
| PUT | `/api/lostfound/:id/claim` | Logged in | Mark a post as claimed |
| GET | `/api/analytics/overview` | Admin | Aggregated stats for the dashboard |

---

## 8. Database schema summary

```
User
 ├─ name, email, password (hashed), role (student/staff/admin)
 ├─ department        (staff only — which category they handle)
 └─ registrationNo    (student only)

Complaint
 ├─ student            → ref User
 ├─ assignedTo          → ref User
 ├─ title, description, category
 ├─ status              (Pending / In Review / Resolved)
 ├─ proofImage, resolutionNote, resolutionProof
 ├─ rating, feedback
 └─ timeline[]          (status change history)

LostItem
 ├─ postedBy            → ref User
 ├─ type                (lost / found)
 ├─ itemName, description, category, location, image
 └─ status               (Open / Claimed), claimedBy → ref User
```

---

## 9. Common viva questions, answered

**Q: Why MongoDB instead of MySQL?**
The data here is naturally document-shaped (a complaint has a nested,
variable-length `timeline` array, for example) and the app's schema is
still evolving during a student project — MongoDB doesn't need a rigid,
predefined table structure the way a relational database does.

**Q: Where are passwords stored?**
Never in plain text. `User.js`'s `pre("save")` hook hashes every password
with bcrypt before it touches the database, and login uses
`bcrypt.compare()` — the plain password is never stored anywhere.

**Q: What happens if a staff member tries to open another department's complaint?**
`getAssignedComplaints` only ever queries `Complaint.find({ assignedTo: req.user._id })`
— so a staff member can only ever see complaints assigned to *them*, enforced
server-side, not just hidden in the UI.

**Q: What's the difference between `protect` and `allowRoles`?**
`protect` answers "is anyone logged in?" `allowRoles` answers "is this specific
logged-in person allowed to do this?" They're separate middlewares so they can
be combined differently per route (e.g. some routes just need `protect`,
others need both).

**Q: Why does the 3D scene only appear on the homepage?**
Three.js scenes are relatively heavy to render continuously. Keeping it isolated
to the marketing/landing page keeps the actual working dashboards (where users
spend most of their time) fast and distraction-free.
