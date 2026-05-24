# Project Abstract: Cricket Live Dashboard Portal

## 1. Project Title
**Cricket Live Dashboard Portal** (alternatively *Smart Cricket Dashboard* / *CricScore Live*)

## 2. Introduction
In today’s digital era, sports lovers demand immediate, visually attractive, and detailed match analytics. Traditional sports platforms often offer heavy websites that load slowly or look complicated. The **Cricket Live Dashboard Portal** is a web-based portal inspired by high-end sports TV broadcast graphics. It provides a real-time match tracking interface designed using the MERN stack (MongoDB, Express.js, React.js, Node.js). 

This portal has been developed as a final-year presentation project, balancing a sleek, high-fidelity user interface (dark theme, neon indicators, dynamic analytics charts) with a clean, modular structure that is easy to explain and demonstrate during a viva examination.

## 3. Problem Statement
Most open-source sports platforms are either:
1. Overly complex, requiring heavy server setups and complicated API integrations.
2. Poorly styled, lacking responsive designs, modern CSS glassmorphism, or animated progress indicators.
3. Unsuitable for academic presentations because they rely on third-party paid APIs that are difficult to debug or mock.

This project addresses these gaps by implementing a standalone, database-backed, real-time sports portal with a custom-engineered administrative scorecard dashboard, removing dependency on external paid API feeds.

## 4. System Objectives
- **Real-Time Synchronisation:** Display match parameters (score, overs, batting order, and bowlers) instantly without reloading the browser using Socket.io.
- **Data Analytics:** Leverage Recharts to render visual graphs showing score progressions and win probabilities.
- **Admin Control Deck:** Provide an authenticated panel for the admin to simulate scoring updates, overs, wickets, and commentaries.
- **Responsive Layout:** Ensure compatibility across desktops, laptops, tablets, and smartphones using Tailwind CSS.
- **Academic Viability:** Create database schemas and APIs that showcase core computer science concepts (CRUD, database normalization, session handling).

## 5. Technology Stack
- **Frontend:** React.js (Vite), Tailwind CSS, Lucide React (Icons), Recharts (SVG-based charting).
- **Backend:** Node.js, Express.js, Mongoose (MongoDB ODM).
- **Database:** MongoDB (NoSQL database).
- **Real-Time Integration:** Socket.IO.
- **Authentication:** JSON Web Tokens (JWT), BcryptJS.

## 6. System Architecture (ASCII Diagram)
```text
  ┌─────────────────────────────────────────────────────────────┐
  │                        CLIENT SIDE                          │
  │                      React.js / Vite                        │
  │                                                             │
  │  ┌───────────────┐   ┌────────────────┐   ┌──────────────┐  │
  │  │ Landing Page  │   │  Live Match    │   │  Admin Panel │  │
  │  └───────────────┘   └────────┬───────┘   └───────┬──────┘  │
  └───────────────────────────────┼───────────────────┼─────────┘
                                  │ (REST API)        │ (POST / PUT Updates)
                                  │                   │ (with JWT Header)
                                  ▼                   ▼
  ┌─────────────────────────────────────────────────────────────┐
  │                        SERVER SIDE                          │
  │                      Node.js / Express                      │
  │                                                             │
  │  ┌───────────────────────┐             ┌─────────────────┐  │
  │  │   Auth Middleware     │             │    Socket.IO    │  │
  │  └──────────┬────────────┘             └────────┬────────┘  │
  │             │ (Verify JWT)                      │           │
  │             ▼                                   │ (Instant  │
  │  ┌───────────────────────┐                      │  Broadcast)
  │  │      API Routes       │                      │           │
  │  └──────────┬────────────┘                      │           │
  └─────────────┼───────────────────────────────────┼───────────┘
                │ (CRUD Queries)                    │
                ▼                                   │
  ┌─────────────────────────────────────────────────┼───────────┐
  │                     DATABASE LAYER              │           │
  │                       MongoDB                   │           │
  │                                                 │           │
  │  ┌──────────────────────────────────────────────▼────────┐  │
  │  │  Collections: Users, Teams, Players, Matches, Comm   │  │
  │  └──────────────────────────────────────────────────────┘  │
  └─────────────────────────────────────────────────────────────┘
```

## 7. System Requirements

### Hardware Requirements
- **Processor:** Dual-core 2.0 GHz or higher (Intel Core i3/i5/i7 or AMD Ryzen).
- **RAM:** Minimum 4 GB (8 GB recommended).
- **Storage:** 500 MB of free hard disk space.

### Software Requirements
- **Operating System:** Windows 10/11, macOS, or Linux.
- **Environment:** Node.js (v18.x or later).
- **Database:** MongoDB Community Server (v6.x or later).
- **Web Browser:** Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari.
