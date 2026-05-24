# Viva Questions and Answers (Evaluation Guide)

This guide provides 25+ questions and answers tailored for a final-year BCA student presenting this **Cricket Live Dashboard Portal**.

---

## 1. Core Architecture & Tech Stack

### Q1: What is the MERN stack, and what role does each component play in your project?
- **M (MongoDB):** The Database. It stores all data for users, players, teams, matches, and commentaries as flexible JSON-like documents.
- **E (Express.js):** The Backend Framework. It runs on top of Node.js and manages API routes (like `/api/matches`) and server request-response cycles.
- **R (React.js):** The Frontend Library. It builds the interactive user interfaces, handles routes on the client side, and renders charts and score updates.
- **N (Node.js):** The Runtime Environment. It executes our JavaScript server-side code outside the browser.

### Q2: Why did you choose Vite instead of Create React App (CRA)?
Vite is a modern frontend build tool. It is significantly faster than CRA because it uses native ES modules to compile code on-demand during development (Hot Module Replacement) and uses Rollup for efficient production builds.

### Q3: What is the difference between SQL (Relational) and NoSQL (Non-Relational) databases?
- **SQL (like MySQL):** Stores data in rigid, tabular rows and columns, requiring predefined schemas and foreign key joins.
- **NoSQL (like MongoDB):** Stores data in flexible, dynamic documents (BSON/JSON format). It scales horizontally and handles unstructured or changing structures easily, which is ideal for rapidly changing live match data.

### Q4: What is Mongoose?
Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides a schema-based solution to model application data, handles validation, and simplifies database queries.

---

## 2. Authentication & Security

### Q5: How does your Login System work?
1. The user inputs their email and password on the login form.
2. The frontend sends a POST request to `/api/auth/login`.
3. The backend checks if the email exists, hashes the input password using `bcryptjs`, and compares it with the stored hash.
4. If correct, the backend generates a JSON Web Token (JWT) signed with a secret key and sends it back to the client.
5. The client saves this token in `localStorage` and appends it to subsequent request headers (as a Bearer token) to access protected pages like the Admin panel.

### Q6: What is a JSON Web Token (JWT) and what is its structure?
JWT is an open standard (RFC 7519) that defines a compact and self-contained way to securely transmit information between parties as a JSON object. Its structure consists of three parts separated by dots (`.`):
1. **Header:** Contains the algorithm and token type.
2. **Payload:** Contains the claims (user data like User ID and Name).
3. **Signature:** Verifies that the sender is who they say they are and ensures the message wasn't changed along the way.

### Q7: What is `bcryptjs` and why do we hash passwords?
`bcryptjs` is a library used to securely hash passwords. We never store plain-text passwords in databases because if the database is breached, hackers can steal credentials. Hashing is a one-way mathematical function; it cannot be reversed to discover the original password.

### Q8: What is Middleware in Express? Explain your `protect` middleware.
Middleware functions are functions that have access to the request object (`req`), the response object (`res`), and the next middleware function in the application’s request-response cycle. Our `protect` middleware intercepts requests to secure routes, checks for a valid JWT in the authorization headers, and allows access only if verification succeeds.

---

## 3. Real-Time Interactions (WebSockets)

### Q9: What is Socket.io, and why did you use it instead of regular HTTP polling?
- **HTTP Polling:** Requires the client to send request after request (e.g. every 5 seconds) to ask the server "Is there a new score?". This wastes bandwidth and server resources.
- **Socket.io (WebSockets):** Establishes a single, persistent, bi-directional TCP connection between the client and server. The server can push data (like score updates) to the client immediately the moment it happens, providing instantaneous updates without any page reloading.

### Q10: How does a score updated in the Admin Panel appear instantly on the Live Match page?
1. The admin clicks the update button in the Admin Panel, sending a PUT request to the backend.
2. The backend updates the MongoDB record, retrieves the active Socket.io instance (`io`), and emits a `matchUpdate` event containing the updated match object.
3. The server broadcasts this event to all connected socket clients.
4. The client-side React component receives the event, updates its state using `setMatch()`, and triggers a re-render to display the new scores instantly.

---

## 4. React & Frontend Development

### Q11: What are React Hooks? Which ones did you use?
Hooks are functions that let you hook into React state and lifecycle features from function components.
- `useState`: Manages local component states (like search queries or loading states).
- `useEffect`: Manages side effects (like fetching data from the API on mount or establishing Socket connections).
- `useContext`: Accesses values of a React Context (used here to share login sessions across different pages).

### Q12: Why did you use React Context for authentication instead of passing state down as props?
Auth state (whether user is logged in, their name, and logout functions) is needed by many components at different levels (e.g., `Navbar`, `Sidebar`, `Admin`). Passing props through intermediate components that don't need them (prop drilling) is complex. `AuthContext` allows any component to access the auth state directly.

### Q13: What is the purpose of React Router Dom?
It is a routing library for React. It enables single-page navigation, allowing users to switch pages (e.g., from `/dashboard` to `/live-match`) without the browser requesting a new HTML page from the server, making navigation feel smooth.

### Q14: How did you implement charts?
We used **Recharts**, a modular charting library built on React components. It uses SVG to draw responsive, lightweight, and animated graphics (like the win-probability bar and score-progression area charts).

---

## 5. Fault Tolerance & Architecture Details

### Q15: What is CORS, and why is it needed?
CORS stands for **Cross-Origin Resource Sharing**. By default, web browsers block frontend scripts from accessing APIs on different origins (e.g. React running on port 5173 fetching from Express running on port 5000) for security. CORS middleware on the Express backend relaxes this restriction for our local development.

### Q16: What happens if MongoDB is down when the server starts?
Our database loader (`db.js`) catches connection failures gracefully. It prints a warning inside the terminal but does **not** crash the Node.js server. The frontend will load normally and display a clean warning requesting the database to be started, rather than breaking with a blank screen.

### Q17: Why did you embed batsmen and bowlers array inside the Matches Schema instead of making separate collections?
This is called **De-normalization** in NoSQL. In a live scorecard, we frequently read the current active batsmen and bowlers. Embedding this data inside the Match document allows us to retrieve all live statistics in a single, lightning-fast query, rather than performing multiple joins on different collections.

### Q18: What is a Responsive Layout and how did you implement it?
A responsive layout adapts to different screen sizes (mobile, tablet, desktop). We used Tailwind CSS mobile-first utility classes (like `hidden md:flex` or `grid-cols-1 md:grid-cols-3`) to collapse layout columns and sidebars on small viewports.

---

## 6. Commands & Project Management

### Q19: What is `package.json`?
It is the manifest file of a Node.js project. It lists metadata, scripts (like `npm run dev` to start servers), and the dependencies (libraries) required by our project.

### Q20: What is the difference between `dependencies` and `devDependencies` in `package.json`?
- `dependencies`: Libraries required for the application to run (e.g. `express`, `mongoose`).
- `devDependencies`: Libraries only needed during local development (e.g. `nodemon` for auto-restarting the server).

### Q21: What is the purpose of `seed.js`?
It is a database seeding script. It connects to MongoDB, deletes old documents, and inserts fresh, realistic dummy data (teams, players, matches, and commentaries) so that the application is fully populated and ready for presentation out-of-the-box.
