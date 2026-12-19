# CareerTrack – Job Application Tracker

## Overview
CareerTrack is a full-stack web application for organizing and tracking job applications.

## Features
- Add, view, edit, and delete job applications.
- Track statuses: Applied, Interview, Selected, and Rejected.
- View application statistics on a dashboard.
- Manage company, role, location, and application date.

## Technology Stack
- Frontend: React.js, JavaScript, CSS, Vite
- Backend: Node.js, Express.js
- Data layer: Mongoose and MongoDB Memory Server

## Project Structure
- backend/ – Express server, routes, controllers, and model.
- frontend/ – React user interface.
- .gitignore – excludes dependencies and environment files.

## Setup Instructions

Prerequisites: Node.js and npm.

### Backend
1. Open a terminal in the project root.
2. Run `cd backend`.
3. Run `npm install`.
4. Run `npm start`.

Backend URL: http://localhost:5000

### Frontend
Open a second terminal in the project root.
1. Run `cd frontend`.
2. Run `npm install`.
3. Run `npm run dev`.

Open the local URL displayed by Vite, usually http://localhost:5173.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | List applications |
| POST | /api/applications | Create an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## Database Note
The current development setup uses MongoDB Memory Server. Application records are stored in memory and reset when the backend restarts. Persistent MongoDB storage is not configured.

## Author
Spurthi Kothapalli

GitHub: https://github.com/SpurthiKothapalli25
