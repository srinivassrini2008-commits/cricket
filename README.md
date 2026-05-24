# Cricket Live Dashboard Portal (Final Year BCA Project)

A simple, modern, and broadcast-style Cricket Live Dashboard web application inspired by sports TV score screens. Built using the **MERN Stack** (MongoDB, Express, React, Node) with real-time updates via **Socket.io** and dynamic charting via **Recharts**.

---

## 🌟 Key Features
- **Landing Page:** Premium, dark-themed hero page showcasing the application.
- **Main Dashboard:** Displays active live matches, completed matches, upcoming fixtures, tournament leaderboards, and win probability.
- **Live Broadcast Room:** Broadcast-inspired scoreboard showing batsman partnerships, bowling spells, live scrolling commentary (color-coded for wickets/boundaries), and over-by-over progress charts.
- **Teams & Squads Page:** Standings table with wins/losses counters and expandable squad list drawers.
- **Players Directory:** Searchable catalog with filtering inputs sorting players by role and team.
- **Admin Control Panel:** Secured scorer dashboard to simulate live score additions (runs, wickets, overs) and log commentaries.
- **Real-Time Integration:** Scores and commentaries broadcast instantly across all connected screens via Socket.io.
- **Examiner-Friendly Login:** One-click credentials auto-fill button on the Login screen for fast evaluations.

---

## 📂 Project Structure

```text
/cricket
  ├── /backend
  │     ├── /config          # Database connection (db.js)
  │     ├── /models          # Mongoose collections (User, Team, Player, Match, Commentary)
  │     ├── /controllers     # Route handler logic
  │     ├── /routes          # API endpoints (auth, teams, players, matches)
  │     ├── /middleware      # Authorization checks (auth.js)
  │     ├── seed.js          # DB seed scripts (Realistic mock tournament data)
  │     ├── server.js        # Backend entry point (Express + Socket.io)
  │     └── package.json
  ├── /frontend
  │     ├── /src
  │     │     ├── /components # Reusable layout components (Navbar, Sidebar)
  │     │     ├── /pages      # Landing, Login, Dashboard, LiveMatch, Teams, Players, Admin, 404
  │     │     ├── /context    # AuthContext for session handling
  │     │     ├── index.css   # Stylesheets (Tailwind directives + custom animations)
  │     │     ├── App.jsx     # Route configurations
  │     │     └── main.jsx
  │     ├── tailwind.config.js
  │     ├── postcss.config.js
  │     └── package.json
  ├── /docs                  # Academic Deliverables
  │     ├── project_abstract.md
  │     ├── er_diagram.md
  │     ├── viva_qa.md
  │     └── ppt_outline.md
  └── README.md              # Installation and run instructions (This file)
```

---

## 🛠️ Step-by-Step Installation & Run Guide

Follow these steps to run the application locally on your Windows machine:

### Prerequisites
1. **Node.js:** Download and install Node.js (LTS version recommended) from [nodejs.org](https://nodejs.org/).
2. **MongoDB Community Server:** Download and install MongoDB from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community).
   - During installation, make sure **"Install MongoDB as a Service"** is checked. This ensures MongoDB runs automatically in the background.

---

### Step 1: Seed the Database
Before running the servers, populate your database with initial players, teams, and match templates:

1. Open a terminal/command prompt.
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Run the database seed script:
   ```bash
   node seed.js
   ```
   *You should see a message saying "Database seeding completed successfully."*

---

### Step 2: Start the Backend Server
1. In the same backend terminal, run:
   ```bash
   npm run start
   ```
   Or, for development mode (with auto-restart on code changes):
   ```bash
   npm run dev
   ```
   *The server will start running on port **5000**.*

---

### Step 3: Start the Frontend Application
1. Open a **new, separate** terminal window.
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the local link displayed in the terminal (usually `http://localhost:5173`).

---

## 🔑 Administrative Access

- **Admin Page Link:** Click "Admin Panel" in the sidebar.
- **Login Credentials:**
  - **Email:** `admin@cricket.com`
  - **Password:** `admin123`
- *Shortcut:* On the Login screen, click the green **"Auto-fill Credentials"** button to fill in these details instantly.

---

## 🎓 Academic Documents (Located in `/docs` directory)
For report preparation and viva training, refer to these generated files:
1. **Project Abstract:** [project_abstract.md](file:///c:/Users/HP/Desktop/cricket/docs/project_abstract.md)
2. **ER Diagram & Schema:** [er_diagram.md](file:///c:/Users/HP/Desktop/cricket/docs/er_diagram.md)
3. **Viva Q&A Prep Sheet:** [viva_qa.md](file:///c:/Users/HP/Desktop/cricket/docs/viva_qa.md)
4. **PPT Presentation Points:** [ppt_outline.md](file:///c:/Users/HP/Desktop/cricket/docs/ppt_outline.md)
