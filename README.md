# CloudOps Hub

A full-stack MERN application for managing cloud infrastructure resources and tracking operational incidents across AWS, GCP, Azure, and other providers.

## Tech Stack
- **Backend:** Node.js, Express, MongoDB Atlas, Mongoose
- **Frontend:** React, Vite, native Fetch API, responsive custom CSS
- **Tooling:** Nodemon, Git, GitHub

## Features
- **Dashboard:** Live summary cards for total resources, total monthly cost, Running/Idle/Stopped counts, open incidents, and a recent incidents table.
- **Resources Management:** Full CRUD (add, edit, delete) with filtering by provider (`AWS`, `GCP`, `Azure`, `Other`), environment (`Dev`, `Staging`, `Prod`), and status (`Running`, `Idle`, `Stopped`).
- **Incidents Management:** Full CRUD linked to cloud resources via MongoDB `ObjectId` references (`populate`), with filtering by severity (`Low`, `Medium`, `High`, `Critical`) and status (`Open`, `Investigating`, `Resolved`).
- **Error Handling & Validation:** Centralized Express error-handling middleware with `CastError` detection (`400 Bad Request`), required-field validation, and non-negative cost validation.

## Project Structure
```text
cloudops-hub/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   │   ├── incidentController.js
│   │   │   └── resourceController.js
│   │   ├── models/
│   │   │   ├── Incident.js
│   │   │   └── Resource.js
│   │   ├── routes/
│   │   │   ├── incidentRoutes.js
│   │   │   └── resourceRoutes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Incidents.jsx
│   │   │   └── Resources.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── screenshots/
└── README.md
```

## API Endpoints

### Resources
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/resources` | List all resources (supports `?provider=&environment=&status=`) |
| `GET` | `/api/resources/:id` | Get a single resource by ID |
| `POST` | `/api/resources` | Create a new resource |
| `PUT` | `/api/resources/:id` | Update a resource by ID |
| `DELETE` | `/api/resources/:id` | Delete a resource by ID |

### Incidents
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/incidents` | List all incidents (supports `?severity=&status=`) |
| `GET` | `/api/incidents/:id` | Get a single incident by ID |
| `POST` | `/api/incidents` | Create a new incident linked to a resource |
| `PUT` | `/api/incidents/:id` | Update an incident by ID |
| `DELETE` | `/api/incidents/:id` | Delete an incident by ID |

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/ranjitpatil7/cloudops-hub.git
cd cloudops-hub
```

### 2. Run the Backend (`http://localhost:5000`)
```bash
cd backend
npm install
```
Create a `.env` file in `backend/` (using `.env.example` as a reference):
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```
Start the backend server:
```bash
npm run dev
```

### 3. Run the Frontend (`http://localhost:5173`)
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## Screenshots

### Initial architecture plan
![Initial architecture plan](screenshots/01-codezero-plan.png)

### Backend setup
![Backend setup](screenshots/02-backend-files.png)

### MongoDB Atlas connection verified
![MongoDB Atlas connection verified](screenshots/03-terminal-connected.png)

### Health endpoint check
![Health endpoint check](screenshots/04-health-endpoint.png)

### CRUD API & `400 Bad Request` error handling check
![CRUD API and 400 Bad Request error handling check](screenshots/05-task2-api-verified.png)

### Live Dashboard with summary cards and recent incidents
![Live Dashboard](screenshots/06-frontend-dashboard.png)

### Resources table with filters and CRUD actions
![Resources table](screenshots/07-frontend-resources.png)

### Incidents table linked to cloud resources
![Incidents table](screenshots/08-frontend-incidents.png)

## Author
**Ranjit Patil** — [GitHub](https://github.com/ranjitpatil7)