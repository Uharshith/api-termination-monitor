# OpsDesk SRE — API Termination Monitor & Admin Incident CRUD

A full-stack MERN application built for the **Frigga Cloud Labs Software Developer Intern** technical assessment. **OpsDesk SRE** combines real-time HTTP endpoint health probing, an instant **API Termination ("Kill Switch")** simulator, and a role-aware Incident CRUD management board (`OPEN` → `IN_PROGRESS` → `RESOLVED`).

---

## 1. Project Name and Description
- **Project Name:** OpsDesk SRE — API Termination Monitor & Admin Incident CRUD
- **GitHub Repository:** [https://github.com/Uharshith/api-termination-monitor](https://github.com/Uharshith/api-termination-monitor)

### Overview & Problem Solved
Modern microservice architectures rely on multiple independent backend APIs (such as Auth, Payments, and Orders). When an endpoint fails or returns `500`/`503` errors, engineering teams need immediate visibility and an automated ticketing workflow to triage the outage before users are impacted.

**OpsDesk SRE** solves this in a unified control plane:
- **Live HTTP Endpoint Probing:** Sends HTTP `GET` requests via Axios to registered URLs, measures response latency in milliseconds (`ms`), and flags HTTP `>= 400` responses or connection timeouts as `DOWN`.
- **Simulated API Termination ("Kill Switch"):** Lets Admins toggle a `503 Service Unavailable` outage on any registered service (`Terminate API` / `Restore API`) to test outage detection and recovery workflows on demand.
- **Automated Incident Creation & Admin CRUD:** Automatically generates a `CRITICAL` `OPEN` incident ticket in MongoDB when a service fails (preventing duplicate active tickets per service) and enables Admins to triage, edit, resolve, or delete incidents.

---

## 2. Features and Functionality
- **Endpoint Registration & Live Health Pinging:** Register any `http://` or `https://` API endpoint, execute on-demand health probes, and monitor real-time `UP` / `DOWN` health cards with response latency in milliseconds.
- **API Termination Simulator:** Instantly simulate an API crash (`Terminate API`) and recovery (`Restore API`) to verify automated incident creation and resolution without waiting for an external third-party outage.
- **Role-Based Access Control Toggle:** Switch seamlessly between **Admin (Full Control)** (register/terminate/delete APIs, transition incident statuses, edit/delete tickets) and **Standard User (Report Only)** (monitor endpoint health and log new manual issues).
- **Full Incident CRUD & Filtering:** Create manual incident tickets, read and filter records by lifecycle status (`ALL`, `OPEN`, `IN_PROGRESS`, `RESOLVED`) or keyword search, update descriptions/assignees/statuses, and delete resolved or invalid records.

---

## 3. Technologies Used
- **Frontend:** React 19, Vite, Axios, Lucide React Icons, Custom Dark Glassmorphism CSS
- **Backend:** Node.js, Express.js, Mongoose ODM, Axios (HTTP Probe Engine), CORS, Dotenv
- **Database:** MongoDB Atlas
- **AI Development Assistant:** Code0 VS Code Extension (`frigga.code0`)

---

## 4. Application Architecture
```text
┌─────────────────────────────────────────────────────────────┐
│                   React (Vite) Frontend                     │
│  ├── ServicePanel.jsx    (Register, Ping, Terminate/Restore)│
│  └── IncidentSection.jsx (CRUD Form, Filter Tabs, Cards)    │
└──────────────────────────────┬──────────────────────────────┘
                               │ Axios REST API (/api/*)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Node.js + Express Backend                   │
│  ├── opsRoutes.js        (REST API Route Definitions)       │
│  └── opsController.js    (runHealthProbe + Auto-Incident)   │
└──────────────────────────────┬──────────────────────────────┘
                               │ Mongoose ODM
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                       MongoDB Atlas                         │
│  ├── services   (name, url, status, isSimulatedDown, ms)    │
│  └── incidents  (serviceId, title, severity, status, owner) │
└─────────────────────────────────────────────────────────────┘
```

### Folder Structure
```text
api-termination-monitor/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/         # ServicePanel.jsx, IncidentSection.jsx
│   │   ├── services/           # api.js (Axios client)
│   │   ├── App.jsx             # Role state, dashboard layout, API orchestration
│   │   └── index.css           # Dark theme styling
│   ├── .env.example
│   └── package.json
├── server/                     # Node.js + Express backend
│   ├── config/                 # db.js (MongoDB Atlas connection)
│   ├── controllers/            # opsController.js (health probes & CRUD logic)
│   ├── models/                 # Service.js, Incident.js (Mongoose schemas)
│   ├── routes/                 # opsRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Express entry point
└── README.md
```

### REST API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/services` | Retrieve all monitored API endpoints |
| `POST` | `/api/services` | Register a new endpoint and execute initial health probe |
| `POST` | `/api/services/:id/check` | Manually ping an endpoint and update latency/status |
| `PATCH` | `/api/services/:id/simulate-crash` | Toggle simulated `503` API termination state |
| `DELETE` | `/api/services/:id` | Delete a monitored endpoint |
| `GET` | `/api/incidents` | Retrieve all incidents (auto-generated and manual) |
| `POST` | `/api/incidents` | Create a new manual incident ticket |
| `PUT` | `/api/incidents/:id` | Update incident details, assignee, or lifecycle status |
| `DELETE` | `/api/incidents/:id` | Delete an incident record |

---

## 5. Setup and Installation Instructions

### Prerequisites
- **Node.js** (v18 or higher) and **npm** (v9 or higher)
- A **MongoDB Atlas** cluster URI (with your IP or `0.0.0.0/0` whitelisted under Network Access)

### Step 1: Clone the Repository
```bash
git clone [https://github.com/Uharshith/api-termination-monitor.git](https://github.com/Uharshith/api-termination-monitor.git)
cd api-termination-monitor
```

### Step 2: Install Backend Dependencies & Configure Environment (`server/`)
```bash
cd server
npm install
```
Create a `.env` file inside `server/` (you can copy `server/.env.example`):
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/opsdesk?retryWrites=true&w=majority
```
*(Note: If your MongoDB password contains special characters such as `@`, URL-encode them, e.g., `@` → `%40`.)*

### Step 3: Install Frontend Dependencies & Configure Environment (`client/`)
```bash
cd ../client
npm install
```
Create a `.env` file inside `client/` (you can copy `client/.env.example`):
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 6. Instructions to Run the Application

Open **two separate terminals** from the project root directory (`api-termination-monitor/`):

### Terminal 1: Start the Express Backend Server
```bash
cd server
npm run dev
```
*(Or run `npm start` for standard Node execution without nodemon.)*  
Wait until the terminal prints both confirmation messages:
```text
OpsDesk Server running on port 5000
MongoDB Connected: <your-cluster-shard-host>
```

### Terminal 2: Start the React Frontend
```bash
cd client
npm run dev
```
Vite will start the development server and output:
```text
Local: http://localhost:5173/
```
Open **`http://localhost:5173`** in your browser to use the application.

---

## 7. Screenshots or a Short Demonstration

### End-to-End Demonstration Flow
1. **Register & Monitor an API Endpoint (`UP` State):**
   - Ensure the top-right role button is set to **Role: Admin (Full Control)**.
   - In **1. Monitored API Endpoints**, enter `GitHub API` and `https://api.github.com`, then click **Register API**.
   - The Express backend sends a live `GET` probe, receives HTTP `200 OK`, and displays a green **UP** badge with live latency (`ms`).
2. **Simulate API Termination (`DOWN` State + Auto-Incident):**
   - Click **Terminate API** on the service card.
   - The endpoint immediately flips to **DOWN** (`Terminated / 503`), and OpsDesk automatically generates an **`Auto-Detected` `CRITICAL`** ticket with status **`OPEN`** in **2. Incident & Issue CRUD Board**.
3. **Admin Triage, Recovery & CRUD Operations:**
   - Transition the ticket status dropdown from `OPEN` → `IN PROGRESS` → `RESOLVED`.
   - Click **Restore API** to bring the monitored service back to **`UP`**.
   - Test creating manual bug tickets, editing descriptions/assignees, filtering by status tabs (`ALL`, `OPEN`, `IN_PROGRESS`, `RESOLVED`), and deleting resolved records.

*(If you save screenshots inside a `screenshots/` folder in the repository root, uncomment the Markdown image tags below so they render directly on GitHub)*
<!--
![Healthy API Monitoring](screenshots/up-state.png)
![API Termination and Auto-Incident](screenshots/down-incident.png)
![Admin Incident Lifecycle CRUD](screenshots/resolved-admin.png)
-->

---

## 8. AI Development Experience (Code0)
During development, I used the **Code0 VS Code Extension (`frigga.code0`)** directly inside Visual Studio Code to implement backend input validation, refine health-probe lifecycle rules, and enhance frontend search and error handling. Rather than generating blind boilerplate, I worked iteratively with scoped prompts on open files, reviewed every inline diff in VS Code before accepting changes, and independently verified each update against MongoDB Atlas and the live browser UI.

---

## 9. Specific Tasks Completed Using Code0
1. **Endpoint URL Protocol Validation (`server/controllers/opsController.js`):**
   - **How Code0 Helped:** Prompted Code0 to validate incoming `url` strings in `createService` using JavaScript's built-in `URL` constructor so only valid `http://` or `https://` endpoints are accepted.
   - **Independent Verification:** Tested submitting malformed URLs (such as `"github.com"` without a protocol) and confirmed the backend returned `400 Bad Request` without inserting invalid documents into MongoDB.
   - **Outcome:** Prevented malformed URLs from causing unhandled probe failures.

2. **Duplicate-Safe Auto-Incident Creation (`server/controllers/opsController.js`):**
   - **How Code0 Helped:** Used Code0 to refine `runHealthProbe` so it checks `Incident.findOne({ serviceId, status: { $in: ['OPEN', 'IN_PROGRESS'] } })` before creating a new `CRITICAL` incident.
   - **Independent Verification:** Clicked **Ping** repeatedly while a service was in `DOWN` state and checked MongoDB to confirm only one active incident ticket was created per service.
   - **Outcome:** Eliminated duplicate incident spam during repeated health checks.

3. **Auto-Resolve Incidents on API Recovery (`server/controllers/opsController.js`):**
   - **How Code0 Helped:** Asked Code0 to extend `runHealthProbe` so that when `isDown` flips back to `false` (via **Restore API** or a healthy ping), active `autoGenerated` incidents for that `serviceId` automatically transition to `RESOLVED`.
   - **Independent Verification:** Clicked **Terminate API** followed by **Restore API** in the UI and confirmed the corresponding incident card updated automatically to `RESOLVED`.
   - **Outcome:** Closed the end-to-end outage-to-recovery incident lifecycle.

4. **Incident Search & Filter Controls (`client/src/components/IncidentSection.jsx`):**
   - **How Code0 Helped:** Prompted Code0 to add a real-time keyword search input alongside the status filter tabs (`ALL`, `OPEN`, `IN_PROGRESS`, `RESOLVED`) to filter tickets by title and assignee.
   - **Independent Verification:** Created multiple test incidents with varied titles and assignees and verified instant client-side filtering in the browser.
   - **Outcome:** Improved incident triage speed on the Admin CRUD board.

5. **Frontend API Error Banner (`client/src/App.jsx`):**
   - **How Code0 Helped:** Asked Code0 to add a dismissible error banner at the top of the dashboard so backend validation or network errors display clearly to the user.
   - **Independent Verification:** Submitted an invalid URL and temporarily paused the backend server to confirm descriptive error banners appeared and dismissed cleanly.
   - **Outcome:** Provided clear visual feedback when API calls fail.
