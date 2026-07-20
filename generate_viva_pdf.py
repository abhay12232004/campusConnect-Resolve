import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfgen import canvas

PRIMARY   = colors.HexColor("#0F172A")
GOLD      = colors.HexColor("#D4A43A")
GOLD_DARK = colors.HexColor("#B48214")
MUTED     = colors.HexColor("#64748B")
TEXT      = colors.HexColor("#1E293B")
BG_LIGHT  = colors.HexColor("#F8FAFC")
BG_ALT    = colors.HexColor("#F1F5F9")
BORDER    = colors.HexColor("#E2E8F0")

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        n = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self._decorate(n)
            super().showPage()
        super().save()

    def _decorate(self, total):
        self.saveState()
        p = self._pageNumber
        if p == 1:
            self.setFillColor(PRIMARY);  self.rect(0,0,18,792,fill=True,stroke=False)
            self.setFillColor(GOLD);     self.rect(18,0,8,792,fill=True,stroke=False)
            self.restoreState(); return
        # header
        self.setFont("Helvetica-Bold",8); self.setFillColor(GOLD)
        self.drawString(54,750,"CAMPUSCONNECT RESOLVE")
        self.setFont("Helvetica",8);      self.setFillColor(MUTED)
        self.drawRightString(558,750,"Comprehensive Project Report & Viva Guide")
        self.setStrokeColor(BORDER); self.setLineWidth(0.75)
        self.line(54,742,558,742)
        # footer
        self.line(54,52,558,52)
        self.setFont("Helvetica",8); self.setFillColor(MUTED)
        self.drawString(54,40,"Confidential – Academic Viva Submission")
        self.drawRightString(558,40,f"Page {p} of {total}")
        self.restoreState()

def S(name,parent,**kw):
    return ParagraphStyle(name,parent=parent,**kw)

def build():
    doc = SimpleDocTemplate("CampusConnect_Viva_Presentation.pdf", pagesize=letter,
                            leftMargin=54,rightMargin=54,topMargin=72,bottomMargin=72)
    base = getSampleStyleSheet()["Normal"]
    T  = S("T",  base, fontName="Helvetica-Bold", fontSize=24, leading=30, textColor=PRIMARY, spaceAfter=10)
    SB = S("SB", base, fontName="Helvetica",      fontSize=11, leading=16, textColor=MUTED,   spaceAfter=28)
    H1 = S("H1", base, fontName="Helvetica-Bold", fontSize=15, leading=19, textColor=PRIMARY, spaceBefore=14, spaceAfter=8,  keepWithNext=True)
    H2 = S("H2", base, fontName="Helvetica-Bold", fontSize=10, leading=14, textColor=GOLD_DARK,spaceBefore=10,spaceAfter=4, keepWithNext=True)
    B  = S("B",  base, fontName="Helvetica",      fontSize=9,  leading=13, textColor=TEXT,    spaceAfter=5)
    BB = S("BB", base, fontName="Helvetica-Bold", fontSize=9,  leading=13, textColor=TEXT,    spaceAfter=5)
    BU = S("BU", base, fontName="Helvetica",      fontSize=9,  leading=13, textColor=TEXT,    spaceAfter=3,  leftIndent=14, firstLineIndent=-10)
    TH = S("TH", base, fontName="Helvetica-Bold", fontSize=8,  leading=11, textColor=colors.white)
    TD = S("TD", base, fontName="Helvetica",      fontSize=8,  leading=11, textColor=TEXT)
    TDB= S("TDB",base, fontName="Helvetica-Bold", fontSize=8,  leading=11, textColor=TEXT)

    def line_table():
        t = Table([[""]],colWidths=[504],rowHeights=[4])
        t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),GOLD),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),0)]))
        return t

    def make_table(data, widths, header_bg=PRIMARY):
        t = Table(data, colWidths=widths)
        t.setStyle(TableStyle([
            ('BACKGROUND',(0,0),(-1,0),header_bg),
            ('ALIGN',(0,0),(-1,-1),'LEFT'),
            ('VALIGN',(0,0),(-1,-1),'TOP'),
            ('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,BG_LIGHT]),
            ('BOX',(0,0),(-1,-1),0.5,BORDER),
            ('INNERGRID',(0,0),(-1,-1),0.25,BORDER),
            ('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4),
            ('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),
        ]))
        return t

    story = []

    # ── COVER ──────────────────────────────────────────────────
    story += [Spacer(1,90),
        Paragraph("PROJECT PRESENTATION & VIVA GUIDE", S("br",base,fontName="Helvetica-Bold",fontSize=11,textColor=GOLD,spaceAfter=6)),
        Paragraph("CAMPUSCONNECT RESOLVE", T),
        Paragraph("A full-stack MERN campus grievance portal with real-time WebSockets, 3D GPU hero animation, circular dark/light transitions, and guided onboarding tour.", SB),
        line_table(), Spacer(1,170)]
    meta = Table([
        [Paragraph("<b>Architecture:</b> MERN + Socket.io",B), Paragraph("<b>Frontend:</b> React 18 + Vite SPA",B)],
        [Paragraph("<b>Database:</b> MongoDB + Mongoose ODM",B), Paragraph("<b>Developer:</b> Abhay",B)],
        [Paragraph("<b>Styling:</b> Tailwind CSS + Glassmorphism",B), Paragraph("<b>Date:</b> July 15, 2026",B)],
    ], colWidths=[252,252])
    meta.setStyle(TableStyle([('ALIGN',(0,0),(-1,-1),'LEFT'),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
    story += [meta, PageBreak()]

    # ── PAGE 2 : ABOUT THE WEBSITE ──────────────────────────────
    story.append(Paragraph("1. About the Website",H1))
    story.append(Paragraph(
        "<b>CampusConnect Resolve</b> is a digital grievance-management platform built for modern college campuses. "
        "It replaces manual complaint registers and WhatsApp messages with a single web dashboard. "
        "Students can submit issues (Hostel, Mess, Academics, Infrastructure), which the system "
        "automatically routes to the department staff with the lightest workload. Staff resolve "
        "the complaints and attach proof; students receive instant notifications without refreshing the page. "
        "A separate Lost &amp; Found board lets students post and claim missing items.",B))
    story.append(Paragraph("Three user roles exist:",BB))
    for r,d in [("Student","Raises complaints, tracks status, leaves feedback, posts/claims lost items."),
                ("Staff","Views assigned complaints, updates status, uploads resolution proofs."),
                ("Admin","Views all complaints, sees analytics charts, manages the system.")]:
        story.append(Paragraph(f"• <b>{r}</b> — {d}",BU))

    story.append(Paragraph("Folder Structure",H2))
    fd = [
        [Paragraph("<b>Path</b>",TH), Paragraph("<b>Description</b>",TH)],
        [Paragraph("<b>backend/</b>",TDB), Paragraph("Express.js REST API, auth, models, routes, middleware.",TD)],
        [Paragraph("  config/db.js",TD), Paragraph("Opens Mongoose connection to MongoDB.",TD)],
        [Paragraph("  config/socket.js",TD), Paragraph("Initialises Socket.io server; holds userId→socketId map.",TD)],
        [Paragraph("  controllers/",TD), Paragraph("Business logic (authController, complaintController, etc.).",TD)],
        [Paragraph("  middleware/",TD), Paragraph("JWT verifier, role guard, multer upload parser, error handler.",TD)],
        [Paragraph("  models/",TD), Paragraph("Mongoose schemas: User, Complaint, LostItem.",TD)],
        [Paragraph("  routes/",TD), Paragraph("Maps HTTP verbs + paths to controller functions.",TD)],
        [Paragraph("  server.js",TD), Paragraph("Entry point — loads .env, connects DB, starts HTTP + Socket server.",TD)],
        [Paragraph("<b>frontend/</b>",TDB), Paragraph("Vite + React 18 SPA styled with Tailwind CSS.",TD)],
        [Paragraph("  src/api/axios.js",TD), Paragraph("Pre-configured Axios instance; JWT auto-attaches on every request.",TD)],
        [Paragraph("  src/context/",TD), Paragraph("AuthContext (session), SocketContext (notifications), ThemeContext (dark/light).",TD)],
        [Paragraph("  src/hooks/useTourGuide.js",TD), Paragraph("Wraps driver.js onboarding tour steps.",TD)],
        [Paragraph("  src/components/ThreeHero.jsx",TD), Paragraph("Three.js 3D node network rendered on the landing page.",TD)],
        [Paragraph("  src/pages/",TD), Paragraph("StudentDashboard, StaffDashboard, AdminDashboard, Login pages.",TD)],
        [Paragraph("  index.css",TD), Paragraph("Tailwind directives, glassmorphism utilities, animation keyframes.",TD)],
    ]
    story.append(make_table(fd,[140,364]))
    story.append(PageBreak())

    # ── PAGE 3 : BACKEND PACKAGES ───────────────────────────────
    story.append(Paragraph("2. Backend Packages & Their Purpose",H1))
    story.append(Paragraph("All packages listed in <code>backend/package.json</code>:",B))
    bd = [
        [Paragraph("Package",TH), Paragraph("Ver.",TH), Paragraph("What It Does in This Project",TH)],
        [Paragraph("<b>express</b>",TDB), Paragraph("4.19",TD), Paragraph("Core HTTP router — maps GET/POST/PUT/DELETE endpoints to controller functions.",TD)],
        [Paragraph("<b>mongoose</b>",TDB), Paragraph("8.4",TD), Paragraph("ODM layer — enforces schema validation and translates JS objects to MongoDB documents.",TD)],
        [Paragraph("<b>jsonwebtoken</b>",TDB), Paragraph("9.0",TD), Paragraph("Signs login JWTs with a secret key; verifies them on every protected API call.",TD)],
        [Paragraph("<b>bcryptjs</b>",TDB), Paragraph("2.4",TD), Paragraph("Hashes passwords before saving to DB; compares hashes on login.",TD)],
        [Paragraph("<b>socket.io</b>",TDB), Paragraph("4.7",TD), Paragraph("Persistent WebSocket server — pushes real-time status alerts to specific users.",TD)],
        [Paragraph("<b>multer</b>",TDB), Paragraph("1.4",TD), Paragraph("Parses multipart/form-data so users can upload complaint/lost-item proof images.",TD)],
        [Paragraph("<b>cors</b>",TDB), Paragraph("2.8",TD), Paragraph("Adds CORS headers so the React frontend (different port) can call the API.",TD)],
        [Paragraph("<b>dotenv</b>",TDB), Paragraph("16.4",TD), Paragraph("Reads .env file and injects secrets into process.env at startup.",TD)],
        [Paragraph("<b>nodemon</b> (dev)",TDB), Paragraph("3.1",TD), Paragraph("Watches backend files and auto-restarts node when code changes during development.",TD)],
    ]
    story.append(make_table(bd,[100,40,364]))
    story.append(PageBreak())

    # ── PAGE 4 : FRONTEND PACKAGES ──────────────────────────────
    story.append(Paragraph("3. Frontend Packages & Their Purpose",H1))
    story.append(Paragraph("All packages listed in <code>frontend/package.json</code>:",B))
    fdata = [
        [Paragraph("Package",TH), Paragraph("Ver.",TH), Paragraph("What It Does in This Project",TH)],
        [Paragraph("<b>react + react-dom</b>",TDB), Paragraph("18.3",TD), Paragraph("Core rendering engine — manages Virtual DOM, state, and component lifecycle.",TD)],
        [Paragraph("<b>react-router-dom</b>",TDB), Paragraph("6.24",TD), Paragraph("Client-side routing without page reload; includes ProtectedRoute role guards.",TD)],
        [Paragraph("<b>axios</b>",TDB), Paragraph("1.7",TD), Paragraph("HTTP client with a request interceptor that appends JWT to every API call.",TD)],
        [Paragraph("<b>socket.io-client</b>",TDB), Paragraph("4.7",TD), Paragraph("Opens a persistent WebSocket to the backend for real-time notification events.",TD)],
        [Paragraph("<b>three</b>",TDB), Paragraph("0.165",TD), Paragraph("Low-level WebGL engine that compiles and renders 3D geometry on the GPU.",TD)],
        [Paragraph("<b>@react-three/fiber</b>",TDB), Paragraph("8.18",TD), Paragraph("Wraps Three.js as declarative React components that respond to state changes.",TD)],
        [Paragraph("<b>@react-three/drei</b>",TDB), Paragraph("9.122",TD), Paragraph("Provides ready-made Three.js helpers: &lt;Line&gt;, &lt;Html&gt;, camera controls, lighting.",TD)],
        [Paragraph("<b>framer-motion</b>",TDB), Paragraph("12.4",TD), Paragraph("Powers smooth card slide-in, panel expand, and dashboard entry animations.",TD)],
        [Paragraph("<b>recharts</b>",TDB), Paragraph("2.12",TD), Paragraph("Renders interactive bar and pie charts on the Admin analytics dashboard.",TD)],
        [Paragraph("<b>driver.js</b>",TDB), Paragraph("1.6",TD), Paragraph("Step-by-step onboarding tour that highlights UI elements with a dark overlay popup.",TD)],
        [Paragraph("<b>react-countup</b>",TDB), Paragraph("6.5",TD), Paragraph("Animates stat numbers counting up when the dashboard first renders.",TD)],
        [Paragraph("<b>lucide-react</b>",TDB), Paragraph("1.23",TD), Paragraph("SVG icon library used throughout navbars, cards, and buttons.",TD)],
        [Paragraph("<b>tailwind-merge / clsx</b>",TDB), Paragraph("3.6 / 2.1",TD), Paragraph("Utility helpers that merge Tailwind class strings without conflicts.",TD)],
        [Paragraph("<b>vite + @vitejs/plugin-react</b>",TDB), Paragraph("5.3",TD), Paragraph("Blazing-fast dev server and production bundler for the React SPA.",TD)],
        [Paragraph("<b>tailwindcss</b>",TDB), Paragraph("3.4",TD), Paragraph("Utility-first CSS framework — all layout, spacing, color, and effects classes.",TD)],
    ]
    story.append(make_table(fdata,[130,45,329]))
    story.append(PageBreak())

    # ── PAGE 5 : FEATURES ──────────────────────────────────────
    story.append(Paragraph("4. Feature Explanations & Which Files to Show",H1))

    features = [
        ("A. Login & Signup — JWT Authentication",
         "frontend/src/context/AuthContext.jsx, frontend/src/pages/Login.jsx, backend/controllers/authController.js, backend/middleware/authMiddleware.js",
         [("User fills form","Login.jsx calls api.post('/auth/login')."),
          ("Backend verifies","authController uses bcrypt.compare() to check hashed password."),
          ("JWT signed","jsonwebtoken.sign({ id }) returns a token with 7-day expiry."),
          ("Frontend stores","Token saved to localStorage as ccr_user; AuthContext holds it in state."),
          ("Auto-attach","axios.js interceptor reads localStorage and adds 'Bearer &lt;token&gt;' to every request header."),
          ("Route guard","authMiddleware.js decodes token on every protected route; roleMiddleware.js checks role."),
         ]),
        ("B. Dark / Light Mode — Circular Ripple Transition",
         "frontend/src/context/ThemeContext.jsx, frontend/src/index.css",
         [("Click captured","toggleTheme(event) reads event.clientX / clientY — the click origin point."),
          ("View Transition API","document.startViewTransition() takes a 'before' snapshot of the current page."),
          ("flushSync","Forces React to update isDark state synchronously before the 'after' snapshot."),
          ("CSS clip-path animation","Animates ::view-transition-new(root) from circle(0px) to circle(endRadius) over 700ms — a circular reveal."),
          ("Persistent","Theme saved to localStorage so it persists on refresh."),
         ]),
        ("C. Guided Tour — driver.js Onboarding",
         "frontend/src/hooks/useTourGuide.js, frontend/src/index.css (.campus-tour-popover styles)",
         [("First-time check","startAutoTourIfFirst() reads a campus_tour_done flag from localStorage."),
          ("7-step walkthrough","driver() receives an array of steps with element CSS IDs (e.g. #tour-logo, #tour-raise-btn)."),
          ("Overlay + popover","Library dims the page and focuses each element with a styled custom popover."),
          ("Completion flag","onDestroyed callback sets campus_tour_done = 'true' so tour never auto-triggers again."),
         ]),
        ("D. 3D Hero Animation — Three.js Node Network",
         "frontend/src/components/ThreeHero.jsx",
         [("Canvas setup","@react-three/fiber renders a WebGL Canvas inside the landing page hero section."),
          ("20 floating nodes","Random 3D positions generated; nodes move using sine/cosine wave offsets on each GPU frame."),
          ("Dynamic lines","For every pair of nodes within 5 units, a gold &lt;Line&gt; is drawn connecting them."),
          ("HTML overlays","@react-three/drei &lt;Html&gt; portals inject pulsing text badges directly onto 3D node positions."),
         ]),
        ("E. Real-Time Notifications — Socket.io",
         "backend/config/socket.js, frontend/src/context/SocketContext.jsx",
         [("Client connects","SocketContext opens io('http://localhost:5000') on login."),
          ("User registers","Frontend emits 'register' with the logged-in user's _id."),
          ("Map stored","Backend stores { userId: socketId } in an in-memory Map."),
          ("Staff resolves","complaintController calls sendNotification(studentId, payload)."),
          ("Push to client","Socket.io looks up socketId from Map and emits 'notification' only to that user."),
          ("Bell icon updates","SocketContext listener appends the event to the notifications array — badge appears instantly."),
         ]),
    ]

    for title, files, steps in features:
        story.append(Paragraph(title, H2))
        story.append(Paragraph(f"<b>Files:</b> <code>{files}</code>", B))
        for label, desc in steps:
            story.append(Paragraph(f"<b>{label}</b> — {desc}", BU))
        story.append(Spacer(1,4))

    story.append(PageBreak())

    # ── PAGE 6 : API REFERENCE ─────────────────────────────────
    story.append(Paragraph("5. REST API Reference",H1))
    story.append(Paragraph(
        "<b>What is an API?</b> An Application Programming Interface (API) is a contract between two software systems that defines how they share data. "
        "Our React frontend never touches MongoDB directly — it always talks through the Express REST API.",B))
    story.append(Paragraph(
        "<b>What is REST?</b> Representational State Transfer uses standard HTTP verbs (GET = read, POST = create, PUT = update, DELETE = remove) "
        "and is <i>stateless</i> — every request carries its own auth token instead of relying on a server session.",B))

    api_data = [
        [Paragraph("Method",TH), Paragraph("Endpoint",TH), Paragraph("Who Can Call",TH), Paragraph("What It Does",TH)],
        [Paragraph("POST",TD), Paragraph("/api/auth/register",TD), Paragraph("Public",TD), Paragraph("Creates a new student account, hashes password, returns JWT.",TD)],
        [Paragraph("POST",TD), Paragraph("/api/auth/login",TD), Paragraph("Public",TD), Paragraph("Validates credentials, returns signed JWT on success.",TD)],
        [Paragraph("GET",TD), Paragraph("/api/auth/me",TD), Paragraph("All logged-in",TD), Paragraph("Decodes token and returns the current user's profile.",TD)],
        [Paragraph("POST",TD), Paragraph("/api/complaints",TD), Paragraph("Student",TD), Paragraph("Submits complaint + proof image; auto-routes to staff.",TD)],
        [Paragraph("GET",TD), Paragraph("/api/complaints/mine",TD), Paragraph("Student",TD), Paragraph("Returns complaints raised by the authenticated student.",TD)],
        [Paragraph("GET",TD), Paragraph("/api/complaints/assigned",TD), Paragraph("Staff",TD), Paragraph("Returns complaints assigned to the logged-in staff member.",TD)],
        [Paragraph("GET",TD), Paragraph("/api/complaints",TD), Paragraph("Admin",TD), Paragraph("Returns all complaints in the system.",TD)],
        [Paragraph("PUT",TD), Paragraph("/api/complaints/:id/status",TD), Paragraph("Staff / Admin",TD), Paragraph("Updates status (Pending → In Review → Resolved) with optional proof image.",TD)],
        [Paragraph("PUT",TD), Paragraph("/api/complaints/:id/feedback",TD), Paragraph("Student",TD), Paragraph("Submits star rating and written feedback after resolution.",TD)],
        [Paragraph("POST",TD), Paragraph("/api/lostfound",TD), Paragraph("All logged-in",TD), Paragraph("Posts a lost or found item listing with an image.",TD)],
        [Paragraph("GET",TD), Paragraph("/api/lostfound",TD), Paragraph("All logged-in",TD), Paragraph("Returns all active lost and found listings.",TD)],
        [Paragraph("GET",TD), Paragraph("/api/lostfound/mine",TD), Paragraph("All logged-in",TD), Paragraph("Returns listings posted by the current user.",TD)],
        [Paragraph("PUT",TD), Paragraph("/api/lostfound/:id/claim",TD), Paragraph("All logged-in",TD), Paragraph("Marks an item as claimed and records the claimer.",TD)],
        [Paragraph("GET",TD), Paragraph("/api/analytics/overview",TD), Paragraph("Admin",TD), Paragraph("Uses MongoDB aggregation to return complaint stats and avg ratings.",TD)],
    ]
    story.append(make_table(api_data,[45,150,90,219]))
    story.append(PageBreak())

    # ── PAGE 7 : VIVA Q&A ──────────────────────────────────────
    story.append(Paragraph("6. Viva Q&A Preparation",H1))
    qa = [
        ("Why MongoDB over SQL?",
         "Complaints have variable structures (different categories, optional timeline entries, optional feedback). "
         "MongoDB's flexible document model stores nested arrays natively — no complex multi-table JOINs needed. "
         "It also scales horizontally and runs aggregation pipelines at database speed."),
        ("How does auto-routing of complaints work?",
         "In complaintController.js, on POST /api/complaints, the code queries all staff in the complaint's department, "
         "counts each staff member's open (unresolved) assignments, and assigns the new complaint to whichever "
         "staff member has the minimum count — a simple load-balancing algorithm entirely in Node.js."),
        ("How is authentication secured?",
         "Passwords are never stored in plain text. bcryptjs salts and hashes them before saving. "
         "On login, bcrypt.compare() checks the typed password against the hash. "
         "A JWT signed with JWT_SECRET is returned and verified on every protected API call via authMiddleware.js."),
        ("What is Socket.io and why is it used here?",
         "HTTP is request-response: the client must ask before the server can answer. "
         "Socket.io opens a persistent bidirectional channel. When staff resolve a complaint, the backend "
         "pushes a notification to the student instantly — no polling, no page refresh needed."),
        ("What does seed.js do?",
         "Admin and departmental staff accounts cannot be registered publicly for security. "
         "seed.js is a one-time script that inserts pre-defined admin and staff credentials directly into MongoDB, "
         "establishing the roles the auto-routing system depends on before the app goes live."),
        ("How does the circular dark/light transition work?",
         "The browser's View Transitions API takes a snapshot of the current DOM and the updated DOM. "
         "We animate the new snapshot expanding from a circle(0px) at the click coordinates to circle(full-screen-radius) "
         "over 700ms using the Web Animations API — creating a smooth radial reveal effect."),
        ("How does the 3D hero animation run without lagging the page?",
         "Three.js renders on a dedicated WebGL canvas using the GPU — completely separate from the React DOM. "
         "@react-three/fiber's useFrame hook runs the position updates inside the browser's requestAnimationFrame loop, "
         "so it never blocks the main JavaScript thread or causes React re-renders."),
    ]
    for q,a in qa:
        story.append(Paragraph(f"<b>Q: {q}</b>", BB))
        story.append(Paragraph(a, B))
        story.append(Spacer(1,4))

    story.append(Spacer(1,10))
    story.append(Paragraph("Conclusion",H2))
    story.append(Paragraph(
        "CampusConnect Resolve demonstrates industry-standard MERN practices: "
        "stateless JWT auth, real-time WebSockets, GPU-rendered 3D graphics, and an accessible onboarding experience — "
        "all deployed as two decoupled services (Vercel + Render).", B))

    doc.build(story, canvasmaker=NumberedCanvas)
    print("PDF generated: CampusConnect_Viva_Presentation.pdf")

if __name__ == "__main__":
    build()
