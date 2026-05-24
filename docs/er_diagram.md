# Entity-Relationship (ER) Diagram Explanation

This document details the database schema, entity fields, data types, and collection relationships used in the **Cricket Live Dashboard Portal**.

---

## 1. Database Collections & Fields

The application implements 5 main collections in MongoDB. Each collection is documented below:

### A. Users Collection (Authentication)
*Acts as the account credentials for administration access.*
- `_id`: ObjectId (Primary Key, Auto-Generated)
- `name`: String (Required)
- `email`: String (Required, Unique, Email Regex Constraint)
- `password`: String (Required, Hashed with BcryptJS)
- `createdAt`: Date (Default: Date.now)

### B. Teams Collection
*Stores tournament metadata and overall standings.*
- `_id`: ObjectId (Primary Key, Auto-Generated)
- `teamName`: String (Required, Unique)
- `logo`: String (Team Initials or Image Path)
- `captain`: String (Name of the Captain)
- `wins`: Number (Default: 0)
- `losses`: Number (Default: 0)
- `createdAt` / `updatedAt`: Dates (Auto-Managed)

### C. Players Collection
*Details player statistics and association.*
- `_id`: ObjectId (Primary Key, Auto-Generated)
- `playerName`: String (Required)
- `team`: String (Foreign Key matching `teamName` in Teams)
- `role`: String (Enum: Batsman, Bowler, All-Rounder, Wicket-Keeper)
- `runs`: Number (Default: 0)
- `wickets`: Number (Default: 0)
- `matches`: Number (Default: 0)
- `strikeRate`: Number (Decimal, Default: 0.0)
- `createdAt` / `updatedAt`: Dates (Auto-Managed)

### D. Matches Collection
*The central data store for live, completed, and upcoming matches. Embedding stats within this entity allows high read-performance for real-time dashboard renders.*
- `_id`: ObjectId (Primary Key, Auto-Generated)
- `teamA`: String (Required, Matching Team A name)
- `teamB`: String (Required, Matching Team B name)
- `teamALogo` / `teamBLogo`: Strings
- `scoreA` / `scoreB`: Strings (e.g. "172/6")
- `oversA` / `oversB`: Strings (e.g. "16.4")
- `currentBatting`: String
- `status`: String (Enum: Live, Completed, Upcoming)
- `matchStatusText`: String (Broadcast descriptor, e.g. "Needs 14 runs to win")
- `venue`: String
- `winProbability`: Number (Integer % representation for Team A)
- `batsmen`: Array of Embedded Objects (Active on-crease players):
  - `playerName`: String
  - `runs`: Number
  - `balls`: Number
  - `strikeRate`: Number
  - `isStriker`: Boolean
- `bowlers`: Array of Embedded Objects (Active bowling figures):
  - `playerName`: String
  - `overs`: String
  - `wickets`: Number
  - `runsConceded`: Number
  - `economy`: Number

### E. Commentary Collection
*Historical commentary log for live match pages.*
- `_id`: ObjectId (Primary Key, Auto-Generated)
- `matchId`: ObjectId (Foreign Key Reference to Matches collection)
- `text`: String (Required, description of the delivery)
- `over`: String (Required, e.g., "16.4")
- `type`: String (Enum: normal, four, six, wicket)
- `createdAt`: Date (Default: Date.now)

---

## 2. Collection Relationships (Cardinallities)

1. **Teams to Players (One-to-Many):** One team can contain many players. Linked via the `team` field in the Players collection matching `teamName` in the Teams collection.
2. **Matches to Commentary (One-to-Many):** One match has many commentary entries. Linked via `matchId` in the Commentary collection referencing `_id` in the Matches collection.
3. **Teams to Matches (One-to-Many):** Teams are referenced inside the matches schema using string keys (`teamA`, `teamB`) to render matching scoreboard information.

---

## 3. Entity-Relationship Diagram (ASCII Visualisation)

```text
               ┌──────────────────────┐
               │        USERS         │
               ├──────────────────────┤
               │ PK  _id (ObjectId)   │
               │     name             │
               │     email (Unique)   │
               │     password (Hashed)│
               └──────────────────────┘

  ┌──────────────────────┐                     ┌────────────────────────┐
  │        TEAMS         │                     │        PLAYERS         │
  ├──────────────────────┤                     ├────────────────────────┤
  │ PK  _id (ObjectId)   │                     │ PK  _id (ObjectId)     │
  │ UK  teamName ────────┼── (One-to-Many) ───►│ FK  team (String)      │
  │     logo             │                     │     playerName         │
  │     captain          │                     │     role (Enum)        │
  │     wins             │                     │     runs, wickets      │
  │     losses           │                     │     matches, strikeRate│
  └──────────────────────┘                     └────────────────────────┘
            │
            │ (String reference)
            ▼
  ┌──────────────────────┐                     ┌────────────────────────┐
  │       MATCHES        │                     │       COMMENTARY       │
  ├──────────────────────┤                     ├────────────────────────┤
  │ PK  _id (ObjectId) ──┼── (One-to-Many) ───►│ PK  _id (ObjectId)     │
  │     teamA, teamB     │                     │ FK  matchId (ObjectId) │
  │     scoreA, scoreB   │                     │     text               │
  │     oversA, oversB   │                     │     over               │
  │     status (Enum)    │                     │     type (Enum)        │
  │     batsmen[] (Embed)│                     └────────────────────────┘
  │     bowlers[] (Embed)│
  └──────────────────────┘
```
