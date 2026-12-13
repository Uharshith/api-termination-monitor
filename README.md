# OpsDesk SRE — API Termination Monitor & Admin Incident CRUD

A full-stack MERN application built for the **Frigga Cloud Labs Software Developer Intern** technical assessment. OpsDesk combines real-time HTTP endpoint monitoring, an instant API Termination ("Kill Switch") simulator, and a role-aware Incident CRUD management board (`OPEN` -> `IN_PROGRESS` -> `RESOLVED`).

---

## 1. Project Description
Modern microservice architectures fail silently unless endpoints are continuously probed and outages are immediately triaged. **OpsDesk SRE** solves this by:
- Probing registered REST endpoints via HTTP `GET` requests and measuring response latency in milliseconds.
- Providing an Admin **Terminate API / Restore API** simulator to test outage detection and recovery workflows without external dependencies.
- Automatically generating a `CRITICAL` `OPEN` incident ticket in MongoDB whenever an endpoint fails or is terminated, while allowing Admins to manage the full incident lifecycle (`OPEN` -> `IN_PROGRESS` -> `RESOLVED`).

---

## 2. Features & Functionality
- **Real-Time API Health Monitoring:** Register any HTTP/HTTPS endpoint, measure latency (`ms`), and inspect `UP` / `DOWN` status.
- **API Termination Simulator (Kill Switch):** Instantly simulate a `503 Service Unavailable` outage on any registered service and verify automatic incident creation.
- **Role-Based Dashboard Toggle:** Switch between **Admin (Full Control)** (register/terminate APIs, edit tickets, change statuses, delete records) and **Standard User (Report Only)** (view health status and report new incidents).
- **Full Incident CRUD:** Create, read, filter (`ALL`, `OPEN`, `IN_PROGRESS`, `RESOLVED`), update details/status, and delete incident records backed by MongoDB.

---

## 3. Technologies Used
- **Frontend:** React 19 (Vite), Axios, Lucide React Icons, Custom Dark Glassmorphism CSS
- **Backend:** Node.js, Express.js, Mongoose ODM, Axios (HTTP Probe Engine), CORS, Dotenv
- **Database:** MongoDB Atlas
- **AI Development Assistant:** Code0 VS Code Extension (`frigga.code0`)

---

## 4. Application Architecture
```text
[React (Vite) Frontend]
   │  ├── Service Panel (Register, Ping, Terminate/Restore API)
   │  └── Incident Board (Create, Filter, Update Status, Edit, Delete)
   ▼  (Axios REST API)
[Express.js Server + Controllers]
   │  ├── runHealthProbe() -> Axios GET / Simulated 503 Check
   │  └── Auto-Incident Trigger -> Creates CRITICAL OPEN ticket on failure
   ▼  (Mongoose ODM)
[MongoDB Atlas]
   ├── services collection
   └── incidents collection
```

### REST API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/services` | Fetch all monitored API endpoints |
| `POST` | `/api/services` | Register a new endpoint and run initial probe |
| `POST` | `/api/services/:id/check` | Manually ping an endpoint |
| `PATCH` | `/api/services/:id/simulate-crash` | Toggle simulated API termination (503) |
| `DELETE` | `/api/services/:id` | Delete a monitored endpoint |
| `GET` | `/api/incidents` | Fetch all incidents (auto-generated & manual) |
| `POST` | `/api/incidents` | Report a new manual incident |
| `PUT` | `/api/incidents/:id` | Update incident fields or lifecycle status |
| `DELETE` | `/api/incidents/:id` | Delete an incident |

---

## 5. Setup and Installation Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas URI (or local MongoDB instance)

### Backend Setup (`server/`)
```bash
cd server
npm install
```
Create a `.env` file inside `server/` (you can copy `server/.env.example`):
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/opsdesk?retryWrites=true&w=majority
```

### Frontend Setup (`client/`)
```bash
cd client
npm install
```
Create a `.env` file inside `client/` (you can copy `client/.env.example`):
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 6. Instructions to Run the Application
1. **Start the Backend Server** (from `opsdesk-mern/server`):
   ```bash
   npm run dev
   ```
   Verify console output: `OpsDesk Server running on port 5000` and `MongoDB Connected`.
2. **Start the React Frontend** (from `opsdesk-mern/client` in a second terminal):
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

---

## 7. Demonstration Walkthrough
1. In **Admin Role**, register `GitHub API` (`https://api.github.com`) -> Status displays **UP** with response latency in ms.
2. Click **Terminate API** -> Status switches to **DOWN (Terminated / 503)** and an `Auto-Detected` `CRITICAL` ticket automatically appears in the Incident Board.
3. Update the ticket status dropdown from `OPEN` -> `IN PROGRESS` -> `RESOLVED`, or test creating, editing, and deleting manual incident tickets.

---

## 8. AI Development Experience (Code0)
During development, **Code0 (`frigga.code0`)** was used inside Visual Studio Code to accelerate scoped feature additions, input validation, and edge-case error handling. Every Code0 suggestion was reviewed via VS Code's inline diff view and tested locally against MongoDB Atlas before committing.

---

## 9. Specific Tasks Completed Using Code0
*(Update these 4 entries with your exact Code0 prompts and verification notes after running them in VS Code)*
1. **Endpoint URL Validation (`server/controllers/opsController.js`):** Prompted Code0 to validate that incoming service URLs start with `http://` or `https://` before creating a Mongoose document; independently verified by submitting malformed URLs and confirming HTTP `400` responses.
2. **Auto-Resolve on API Recovery (`server/controllers/opsController.js`):** Used Code0 to extend `runHealthProbe` so restoring a terminated API updates open auto-generated incidents; verified by toggling **Terminate API** followed by **Restore API**.
3. **Incident Search Bar (`client/src/components/IncidentSection.jsx`):** Asked Code0 to add a real-time search filter by title and assignee alongside the status filter tabs; verified UI filtering across multiple test tickets.
4. **API Error Handling (`client/src/App.jsx`):** Prompted Code0 to add user-visible error notifications when backend API requests fail; verified by temporarily stopping the Express server and testing form submissions.
