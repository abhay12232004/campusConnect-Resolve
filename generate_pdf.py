// campus-connect-resolve1.vercel.app 

import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfgen import canvas

# 1. Colors
PRIMARY_COLOR = colors.HexColor("#1E293B")    # Slate 800
SECONDARY_COLOR = colors.HexColor("#0D9488")  # Teal 600
ACCENT_COLOR = colors.HexColor("#4F46E5")     # Indigo 600
TEXT_DARK = colors.HexColor("#0F172A")        # Slate 900
TEXT_MUTED = colors.HexColor("#475569")       # Slate 600
BG_LIGHT = colors.HexColor("#F8FAFC")         # Slate 50
BG_HEADER = colors.HexColor("#F1F5F9")        # Slate 100
BORDER_COLOR = colors.HexColor("#E2E8F0")     # Slate 200

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute the total page count and draw
    a professional running header and footer on all pages.
    """
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        
        # Don't draw headers/footers on the cover page (Page 1)
        if self._pageNumber == 1:
            # Draw a beautiful cover page background decoration
            self.setFillColor(colors.HexColor("#1E293B")) # Dark Slate
            self.rect(0, 0, 18, 792, fill=True, stroke=False) # Left strip
            self.setFillColor(colors.HexColor("#0D9488")) # Teal accent
            self.rect(18, 0, 8, 792, fill=True, stroke=False) # Next thin strip
            self.restoreState()
            return
            
        # Draw Running Header
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(SECONDARY_COLOR)
        self.drawString(54, 750, "CAMPUSCONNECT RESOLVE")
        self.setFont("Helvetica", 8)
        self.setFillColor(TEXT_MUTED)
        self.drawRightString(558, 750, "Technology Stack & Architecture Report")
        
        self.setStrokeColor(BORDER_COLOR)
        self.setLineWidth(0.75)
        self.line(54, 742, 558, 742)
        
        # Draw Running Footer
        self.setStrokeColor(BORDER_COLOR)
        self.setLineWidth(0.75)
        self.line(54, 52, 558, 52)
        
        self.setFont("Helvetica", 8)
        self.setFillColor(TEXT_MUTED)
        self.drawString(54, 40, "Confidential - Academic Submission Report")
        
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(558, 40, page_text)
        
        self.restoreState()

def create_report(output_filename="CampusConnect_TechStack_Report.pdf"):
    # Target letter size (612 x 792 pt). Margins: 0.75 in (54 pt) left/right, 1.0 in (72 pt) top/bottom
    doc = SimpleDocTemplate(
        output_filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=72,
        bottomMargin=72
    )

    styles = getSampleStyleSheet()
    
    # Custom Paragraph Styles
    title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=28,
        leading=34,
        textColor=PRIMARY_COLOR,
        spaceAfter=12
    )
    
    subtitle_style = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=13,
        leading=18,
        textColor=TEXT_MUTED,
        spaceAfter=30
    )
    
    h1_style = ParagraphStyle(
        'Heading1',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=PRIMARY_COLOR,
        spaceBefore=22,
        spaceAfter=12,
        keepWithNext=True
    )
    
    h2_style = ParagraphStyle(
        'Heading2',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=SECONDARY_COLOR,
        spaceBefore=14,
        spaceAfter=6,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=14,
        textColor=TEXT_DARK,
        spaceAfter=8
    )
    
    body_bold = ParagraphStyle(
        'BodyBold',
        parent=body_style,
        fontName='Helvetica-Bold'
    )
    
    bullet_style = ParagraphStyle(
        'Bullet',
        parent=body_style,
        leftIndent=15,
        firstLineIndent=-10,
        spaceAfter=4
    )
    
    code_style = ParagraphStyle(
        'CodeSnippet',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#0F172A"),
        backColor=BG_LIGHT,
        borderColor=BORDER_COLOR,
        borderWidth=0.5,
        borderPadding=6,
        spaceAfter=10
    )
    
    th_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=colors.white
    )
    
    td_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=TEXT_DARK
    )
    
    td_bold_style = ParagraphStyle(
        'TableCellBold',
        parent=td_style,
        fontName='Helvetica-Bold'
    )

    story = []

    # ================= PAGE 1: COVER PAGE =================
    story.append(Spacer(1, 120))
    story.append(Paragraph("CAMPUSCONNECT RESOLVE", ParagraphStyle('SubTitleBrand', fontName='Helvetica-Bold', fontSize=12, leading=14, textColor=SECONDARY_COLOR, spaceAfter=8)))
    story.append(Paragraph("Comprehensive Technology Stack,<br/>Libraries & System Architecture Report", title_style))
    story.append(Paragraph("A full-stack MERN application for automated campus grievance redressal and lost & found management, incorporating real-time WebSockets and 3D visualization.", subtitle_style))
    
    # Decorative horizontal line
    d_table = Table([[""]], colWidths=[504], rowHeights=[4])
    d_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), SECONDARY_COLOR),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(d_table)
    story.append(Spacer(1, 160))
    
    # Metadata Table at the bottom
    metadata_data = [
        [Paragraph("<b>Project Context:</b> College Viva / Submission", body_style), Paragraph("<b>Status:</b> Ready for Deploy", body_style)],
        [Paragraph("<b>Frameworks:</b> MongoDB, Express, React, Node (MERN)", body_style), Paragraph("<b>Developer:</b> Abhay", body_style)],
        [Paragraph("<b>Real-time Engine:</b> Socket.io (WebSockets)", body_style), Paragraph("<b>Date:</b> July 14, 2026", body_style)]
    ]
    meta_table = Table(metadata_data, colWidths=[252, 252])
    meta_table.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LINEBELOW', (0,0), (-1,-1), 0.25, colors.transparent),
    ]))
    story.append(meta_table)
    story.append(PageBreak())

    # ================= PAGE 2: ARCHITECTURE & BIG PICTURE =================
    story.append(Paragraph("1. Executive Summary & Big Picture", h1_style))
    story.append(Paragraph(
        "<b>CampusConnect Resolve</b> is a state-of-the-art, full-stack campus management application. "
        "It consists of two decoupled subsystems: an autonomous <b>Express REST API backend</b> and a "
        "highly interactive <b>React SPA frontend</b>. The system acts as a centralized dashboard "
        "where students raise complaints (Hostel, Mess, Academics, Infrastructure, etc.) and post lost/found items.",
        body_style
    ))
    story.append(Paragraph(
        "The architecture is designed around key modern software engineering principles, prioritizing "
        "separation of concerns, stateful real-time events, and security. In a viva/technical interview, the modular structure "
        "demonstrates production-grade standards. For example, the frontend never interfaces with the database directly; it "
        "exclusively utilizes secure REST API queries, while Socket.io enables duplex real-time communications.",
        body_style
    ))
    
    story.append(Spacer(1, 10))
    story.append(Paragraph("System Architecture Flow", h2_style))
    
    # Simple diagram using a Table
    diag_data = [
        [Paragraph("<b>React Frontend (Vite)</b><br/>Port 5173 / Client SPA", td_bold_style), 
         Paragraph("<b>Express API (Node.js)</b><br/>Port 5000 / Controller layer", td_bold_style),
         Paragraph("<b>MongoDB (Database)</b><br/>Atlas / Local Mongoose ODM", td_bold_style)],
        [Paragraph("<b>1. HTTP Requests (Axios)</b><br/>Gets dynamic data, posts forms<br/><b>2. WebSockets (Socket.io)</b><br/>Listens for push notifications", td_style),
         Paragraph("<b>1. Routes & Middleware</b><br/>Verifies JWT, handles images<br/><b>2. Business Logic</b><br/>Performs load balancing & DB queries", td_style),
         Paragraph("<b>1. Document Storage</b><br/>Schemas for Users, Complaints, Items<br/><b>2. Performance</b><br/>Db-level aggregations", td_style)]
    ]
    diag_table = Table(diag_data, colWidths=[168, 168, 168])
    diag_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), BG_HEADER),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(diag_table)
    
    story.append(Spacer(1, 15))
    story.append(Paragraph("Core Technology Stack Summary", h2_style))
    
    tech_summary_data = [
        [Paragraph("Layer", th_style), Paragraph("Technology Used", th_style), Paragraph("Role / Implementation Purpose", th_style)],
        [Paragraph("<b>Frontend Core</b>", td_bold_style), Paragraph("React 18, Vite", td_style), Paragraph("Fast, component-driven UI render, instant build reload", td_style)],
        [Paragraph("<b>Styling</b>", td_bold_style), Paragraph("Tailwind CSS", td_style), Paragraph("Responsive utility classes for sleek layout", td_style)],
        [Paragraph("<b>Backend Core</b>", td_bold_style), Paragraph("Node.js, Express.js", td_style), Paragraph("High performance event-driven REST API server", td_style)],
        [Paragraph("<b>Database</b>", td_bold_style), Paragraph("MongoDB, Mongoose ODM", td_style), Paragraph("Flexible document schemas, aggregation pipelines", td_style)],
        [Paragraph("<b>Real-time</b>", td_bold_style), Paragraph("Socket.io (WebSockets)", td_style), Paragraph("Bidirectional push events for instant user alerts", td_style)]
    ]
    tech_table = Table(tech_summary_data, colWidths=[110, 130, 264])
    tech_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), SECONDARY_COLOR),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_LIGHT]),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(tech_table)
    story.append(PageBreak())

    # ================= PAGE 3: BACKEND LIBRARIES =================
    story.append(Paragraph("2. Backend Infrastructure & Libraries", h1_style))
    story.append(Paragraph(
        "The backend is a structured Node.js Express server. It follows an organized structure of models, "
        "middleware, controllers, and routes to isolate and protect operations. "
        "Below are all backend dependencies installed in <code>backend/package.json</code> and their exact roles in the project:",
        body_style
    ))
    
    backend_lib_data = [
        [Paragraph("Dependency / Package", th_style), Paragraph("Version", th_style), Paragraph("Purpose & Project Function", th_style)],
        [Paragraph("<b>express</b>", td_bold_style), Paragraph("^4.19.2", td_style), Paragraph("The core HTTP router. Maps incoming requests (GET/POST/PUT/DELETE) to controller functions and processes bodies.", td_style)],
        [Paragraph("<b>mongoose</b>", td_bold_style), Paragraph("^8.4.1", td_style), Paragraph("Object Document Mapper (ODM). Connects Node.js to MongoDB, enforces structural validation schemas, and compiles operations.", td_style)],
        [Paragraph("<b>jsonwebtoken</b>", td_bold_style), Paragraph("^9.0.2", td_style), Paragraph("Handles creation and verification of JWTs, ensuring stateless, secure user authentication across private endpoints.", td_style)],
        [Paragraph("<b>bcryptjs</b>", td_bold_style), Paragraph("^2.4.3", td_style), Paragraph("Uses salted hashing algorithms to secure user passwords before inserting them into MongoDB. Prevents plain-text leaks.", td_style)],
        [Paragraph("<b>socket.io</b>", td_bold_style), Paragraph("^4.7.5", td_style), Paragraph("Manages active WebSocket connections. Maps users to socket channels so the backend can push real-time status notifications.", td_style)],
        [Paragraph("<b>multer</b>", td_bold_style), Paragraph("^1.4.5-lts.1", td_style), Paragraph("Parses <code>multipart/form-data</code> requests. Handles image uploads (e.g. proof images for complaints/lost items).", td_style)],
        [Paragraph("<b>cors</b>", td_bold_style), Paragraph("^2.8.5", td_style), Paragraph("Configures Cross-Origin Resource Sharing rules, allowing requests from the frontend client (localhost:5173) to reach the API server.", td_style)],
        [Paragraph("<b>dotenv</b>", td_bold_style), Paragraph("^16.4.5", td_style), Paragraph("Loads environmental properties (like database strings and secret keys) from local <code>.env</code> file into <code>process.env</code>.", td_style)],
        [Paragraph("<b>nodemon</b> (dev)", td_bold_style), Paragraph("^3.1.0", td_style), Paragraph("Utility that monitors files for modifications and restarts the node process automatically during development.", td_style)]
    ]
    
    backend_table = Table(backend_lib_data, colWidths=[120, 70, 314])
    backend_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), PRIMARY_COLOR),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_LIGHT]),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(backend_table)
    
    story.append(Spacer(1, 15))
    story.append(Paragraph("Key Backend Architectural Features", h2_style))
    
    story.append(Paragraph("<b>1. Aggregation Pipelines for Analytics:</b> Instead of importing thousands of complaint records into Javascript and computing average resolution rates, the <code>analyticsController.js</code> leverages MongoDB's aggregate API (using <code>$group</code>, <code>$match</code>, and <code>$avg</code>). This executes direct math calculations at database speeds, which is highly efficient.", bullet_style))
    story.append(Paragraph("<b>2. Automatic Load Balancing Routing:</b> When a student raises a complaint under a department, the system queries the database to find all staff assigned to that department, counts their current open unresolved assignments, and routes the new complaint to the staff member with the lowest load.", bullet_style))
    story.append(Paragraph("<b>3. Global Error Handling Middleware:</b> Express custom middleware intercepts all next(error) triggers to yield JSON formats: <code>{ message: error.message, stack: process.env.NODE_ENV === 'production' ? null : error.stack }</code>, keeping the app resilient.", bullet_style))
    
    story.append(PageBreak())

    # ================= PAGE 4: FRONTEND LIBRARIES =================
    story.append(Paragraph("3. Frontend Ecosystem & Libraries", h1_style))
    story.append(Paragraph(
        "The frontend is a single-page application (SPA) created in Vite + React. Styling is done via Tailwind CSS, "
        "providing a fully responsive layout across desktop, tablet, and mobile browsers. "
        "Below are all frontend dependencies declared in <code>frontend/package.json</code> and their specific purposes:",
        body_style
    ))
    
    frontend_lib_data = [
        [Paragraph("Package", th_style), Paragraph("Version", th_style), Paragraph("Purpose & Frontend Role", th_style)],
        [Paragraph("<b>react & react-dom</b>", td_bold_style), Paragraph("^18.3.1", td_style), Paragraph("Core engine for rendering components, updating the Virtual DOM, and managing react state cycles.", td_style)],
        [Paragraph("<b>react-router-dom</b>", td_bold_style), Paragraph("^6.24.0", td_style), Paragraph("Handles client-side routing. Enables clean page shifts without full page reloads. Incorporates router guards.", td_style)],
        [Paragraph("<b>axios</b>", td_bold_style), Paragraph("^1.7.2", td_style), Paragraph("HTTP client to talk to the backend. Configured with a central interceptor that attaches JWT to Authorization headers.", td_style)],
        [Paragraph("<b>socket.io-client</b>", td_bold_style), Paragraph("^4.7.5", td_style), Paragraph("Establishes a persistent bi-directional connection to the backend node server to receive live notification packets.", td_style)],
        [Paragraph("<b>three</b>", td_bold_style), Paragraph("^0.165.0", td_style), Paragraph("Low-level 3D graphics WebGL engine. Renders the rotating geometric shapes on the landing page.", td_style)],
        [Paragraph("<b>@react-three/fiber</b>", td_bold_style), Paragraph("^8.18.0", td_style), Paragraph("A declarative wrapper for Three.js, letting us construct 3D objects as native, dynamic React components.", td_style)],
        [Paragraph("<b>@react-three/drei</b>", td_bold_style), Paragraph("^9.122.0", td_style), Paragraph("Pre-configured components, camera controls, and lighting helpers for React Three Fiber (canvas, lights, meshes).", td_style)],
        [Paragraph("<b>framer-motion</b>", td_bold_style), Paragraph("^12.42.2", td_style), Paragraph("Stateful animation package. Drives smooth card entries, dashboard panel movements, and slide transitions.", td_style)],
        [Paragraph("<b>recharts</b>", td_bold_style), Paragraph("^2.12.7", td_style), Paragraph("Data visualization library. Generates the live administrative dashboards' category bar charts and pie charts.", td_style)],
        [Paragraph("<b>driver.js</b>", td_bold_style), Paragraph("^1.6.0", td_style), Paragraph("Onboarding tour script. Guides first-time student users through raising complaints and tracking features.", td_style)],
        [Paragraph("<b>react-countup</b>", td_bold_style), Paragraph("^6.5.3", td_style), Paragraph("Animation counter that counts up to statistical values, providing dynamic visual feedback on page load.", td_style)],
        [Paragraph("<b>lucide-react</b>", td_bold_style), Paragraph("^1.23.0", td_style), Paragraph("Clean, SVG vector-based icon set matching dashboard sections.", td_style)],
        [Paragraph("<b>tailwind-merge / clsx</b>", td_bold_style), Paragraph("^3.6.0 / ^2.1.1", td_style), Paragraph("Concatenates classes and resolves styling conflicts in conditional UI elements.", td_style)]
    ]
    
    frontend_table = Table(frontend_lib_data, colWidths=[120, 60, 324])
    frontend_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), SECONDARY_COLOR),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_LIGHT]),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(frontend_table)
    
    story.append(Spacer(1, 10))
    story.append(Paragraph("Frontend State Architecture", h2_style))
    story.append(Paragraph("<b>1. Central Auth Provider:</b> Context API (<code>AuthContext.jsx</code>) preserves user states. It caches profile data in both react state and local storage, ensuring page refreshes maintain the user session.", bullet_style))
    story.append(Paragraph("<b>2. Dedicated Socket Channel:</b> The app opens a single websocket client wrapper (<code>SocketContext.jsx</code>) upon login. It registers the student's ID, manages socket event listeners, and stores active notifications.", bullet_style))
    story.append(Paragraph("<b>3. Protected Routing:</b> The <code>ProtectedRoute.jsx</code> acts as a gatekeeper. It checks JWT validity and blocks students from viewing admin portals or staff members from editing student profiles, handling routing client-side.", bullet_style))
    
    story.append(PageBreak())

    # ================= PAGE 5: DATABASE SCHEMAS & FLOWS =================
    story.append(Paragraph("4. Database Schema Structure & Key Flows", h1_style))
    story.append(Paragraph(
        "MongoDB is configured via Mongoose Schemas. We have three primary collections, structured "
        "to optimize speed and limit join operations (using document embeddings when needed):",
        body_style
    ))
    
    # Database structures
    story.append(Paragraph("Database Schemas", h2_style))
    
    schema_data = [
        [Paragraph("Schema / Model", th_style), Paragraph("Fields & Data Types", th_style), Paragraph("Description", th_style)],
        [Paragraph("<b>User</b>", td_bold_style), Paragraph("• name (String)<br/>• email (String, unique)<br/>• password (String, hashed)<br/>• role (Enum: student, staff, admin)<br/>• department (String, staff only)<br/>• registrationNo (String, student only)", td_style), Paragraph("Stores identity details. The password is automatically hashed before saving using pre-save hooks.", td_style)],
        [Paragraph("<b>Complaint</b>", td_bold_style), Paragraph("• student (Ref User)<br/>• assignedTo (Ref User)<br/>• title, description, category (String)<br/>• status (Enum: Pending, In Review, Resolved)<br/>• proofImage, resolutionNote, resolutionProof (String)<br/>• rating, feedback (Number, String)<br/>• timeline (Array of events with status/time)", td_style), Paragraph("Tracks grievance records. The timeline array acts as a historical audit log to render progression on the frontend.", td_style)],
        [Paragraph("<b>LostItem</b>", td_bold_style), Paragraph("• postedBy (Ref User)<br/>• type (Enum: lost, found)<br/>• itemName, description, category, location, image (String)<br/>• status (Enum: Open, Claimed)<br/>• claimedBy (Ref User)", td_style), Paragraph("Lost & Found posts, allowing students to claim matches. Relies on image references to display uploaded objects.", td_style)]
    ]
    schema_table = Table(schema_data, colWidths=[100, 220, 184])
    schema_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), PRIMARY_COLOR),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_LIGHT]),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(schema_table)
    
    story.append(Spacer(1, 15))
    story.append(Paragraph("Core Application Workflows", h2_style))
    
    story.append(Paragraph("<b>1. Authentication Sequence:</b>", body_bold))
    story.append(Paragraph(
        "User inputs login credentials → Frontend fires <code>POST /api/auth/login</code> → Backend verifies hash "
        "via <code>bcrypt.compare()</code> → Backend signs JWT with <code>jsonwebtoken</code> containing User ID → "
        "Frontend saves JWT in <code>localStorage</code> → Axios interceptor automatically appends <code>Bearer &lt;token&gt;</code> "
        "header to all future requests. Backend protect middleware decodes token to authorize request.",
        body_style
    ))
    
    story.append(Paragraph("<b>2. Live Real-time Status Notification Cycle:</b>", body_bold))
    story.append(Paragraph(
        "Staff member changes complaint status to 'In Review' → Backend triggers <code>updateStatus()</code> controller → "
        "Database updates record and appends event to timeline → Backend looks up Student ID in the Socket connection Map → "
        "Sends notification using Socket.io <code>sendNotification(studentId, data)</code> → Frontend "
        "intercepts socket event and updates client-side notifications list, popping up a visual badge instantly.",
        body_style
    ))
    
    story.append(PageBreak())

    # ================= PAGE 6: INTERACTIVE & PREMIUM FRONTEND UI FEATURES =================
    story.append(Paragraph("5. Interactive & Premium Frontend UI Features", h1_style))
    story.append(Paragraph(
        "CampusConnect Resolve implements modern frontend features to provide a polished, "
        "production-grade user experience. Below is the technical breakdown of how these features operate:",
        body_style
    ))
    
    story.append(Paragraph("<b>1. Three.js 3D Node Network (ThreeHero.jsx):</b>", body_bold))
    story.append(Paragraph(
        "On the landing page, an interactive 3D WebGL network is rendered using <code>@react-three/fiber</code> and <code>@react-three/drei</code>. "
        "It dynamically generates 20 floating nodes (3D spheres) in space. The script calculates the distance between each node; "
        "if they are within 5 units, a thin gold line (<code>&lt;Line&gt;</code>) is drawn to connect them. "
        "An animation thread running on the GPU clock updates the positions using sine/cosine waves, simulating an organic, floating network. "
        "Additionally, <code>&lt;Html&gt;</code> portals overlay pulsing HTML tags directly onto the WebGL nodes for attention-grabbing visual alerts.",
        body_style
    ))
    
    story.append(Paragraph("<b>2. Circular Ripple View Transitions (ThemeContext.jsx):</b>", body_bold))
    story.append(Paragraph(
        "To switch between dark and light themes, the app uses the modern <b>View Transitions API</b> combined with CSS custom variables. "
        "When the toggle button is clicked, the mouse coordinates <code>(x, y)</code> are captured. "
        "The theme change is wrapped inside <code>document.startViewTransition()</code>, and React's <code>flushSync()</code> forces a synchronous state update. "
        "This allows the browser to snapshot the before/after views. The code then runs a Web Animation clipping the new layout from a <code>circle(0px)</code> "
        "to a full radial screen expansion (<code>circle(endRadius)</code>) over 700ms, creating a beautiful circular reveal effect.",
        body_style
    ))
    
    story.append(Paragraph("<b>3. Glassmorphism & Hover Micro-interactions (index.css):</b>", body_bold))
    story.append(Paragraph(
        "The visual aesthetics rely on glassmorphism styled through custom Tailwind utility layers. "
        "Components use <code>backdrop-filter: blur(12px)</code> with thin borders. "
        "Hover events trigger 3D translations (<code>hover:-translate-y-1</code>) and drop shadows using localized gold/brass glow definitions "
        "(<code>hover:shadow-brass/10</code>) that animate smoothly using Tailwind transitions.",
        body_style
    ))
    
    story.append(Paragraph("<b>4. Guided Onboarding Tour (driver.js):</b>", body_bold))
    story.append(Paragraph(
        "To assist first-time student users, the system integrates a step-by-step onboarding walkthrough powered by <code>driver.js</code>. "
        "It targets key DOM elements (such as complaint submission and tracking panels), overlays a dark backdrop, "
        "and displays custom-styled HTML popovers that match the application's overall dark aesthetic.",
        body_style
    ))
    
    story.append(PageBreak())

    # ================= PAGE 7: VIVA PREPARATION & CONCLUSION =================
    story.append(Paragraph("6. Viva Preparation Guide & Key Questions", h1_style))
    story.append(Paragraph(
        "During the project defense (viva), examiners evaluate your practical understanding of database design, "
        "API structures, real-time networking, and client state. Here are the key questions you can answer using this report:",
        body_style
    ))
    
    qa_list = [
        ("Q: Why did you choose MERN instead of a relational model (SQL)?",
         "A: Campus grievances have dynamic, non-uniform fields (e.g. variable-length timeline updates, customizable reviews, dynamic attachments). MongoDB's JSON-like document model lets us store nesting easily (like arrays of objects inside a complaint) without complex multi-table joins. It is also fast for reads and scales horizontally."),
         
        ("Q: How are you securing passwords in the system?",
         "A: Passwords are never stored in plain text. We use <b>bcryptjs</b> in our User model's pre-save middleware. When a user registers or changes their password, it is salted and hashed before hitting the database. During login, <code>bcrypt.compare()</code> validates the typed password against the hash."),
         
        ("Q: What is a JWT and how are you using it for API protection?",
         "A: JSON Web Token is a compact, URL-safe container for sending claims between parties. When a user logs in, the backend encodes their ID and role into a JWT using a secret key. The frontend includes this token in the header of every API call. The backend verifies the signature on protected routes, avoiding the need for server-side sessions."),
         
        ("Q: Why do you have a seed.js script?",
         "A: Admin and department staff accounts cannot be registered publicly for security reasons. The <code>seed.js</code> script inserts predefined administrator accounts and departmental staff credentials directly into MongoDB, establishing the roles needed for automatic routing to function on first boot."),
         
        ("Q: How does the Socket.io mapping function?",
         "A: WebSockets need a persistent connection. In <code>config/socket.js</code>, we maintain a JavaScript Map mapping <code>userId</code> to <code>socketId</code>. When a user opens the app, the client registers their user ID. When an action occurs (like staff resolving a complaint), the server retrieves the student's socket ID from the Map and emits the message exclusively to them.")
    ]
    
    for q, a in qa_list:
        story.append(Paragraph(f"<b>{q}</b>", body_bold))
        story.append(Paragraph(a, body_style))
        story.append(Spacer(1, 5))
        
    story.append(Spacer(1, 10))
    story.append(Paragraph("Conclusion", h2_style))
    story.append(Paragraph(
        "CampusConnect Resolve shows standard full-stack development best practices. By combining React SPA frontend speed with Express "
        "REST API scalability and Socket.io's event-driven pipeline, it provides a stable and optimized platform for college administrators, "
        "staff, and students alike.",
        body_style
    ))
    
    # Build Document
    doc.build(story, canvasmaker=NumberedCanvas)
    print("Report generated successfully.")

if __name__ == "__main__":
    create_report()
