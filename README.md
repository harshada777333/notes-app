# Notes App

A simple full-stack notes application built to learn how frontend, backend, and databases work together.

## Features
- Create notes
- View all notes
- Delete notes
- Notes are saved permanently (persist after refresh/restart)

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript (vanilla, no framework)
- **Backend:** Node.js, Express
- **Database:** lowdb (JSON file-based storage)

## Project Structure
## How to Run Locally

### 1. Start the backend
```bash
cd backend
npm install
node server.js
```
Backend runs at `http://localhost:5000`

### 2. Start the frontend (in a separate terminal)
```bash
cd frontend
npx serve .
```
Frontend runs at `http://localhost:3000`

### 3. Open your browser
Go to `http://localhost:3000` and start adding notes.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /notes | Get all notes |
| POST | /notes | Create a new note |
| DELETE | /notes/:id | Delete a note by id |

## What I Learned
Building this project helped me understand:
- How frontend and backend communicate via API calls
- How data gets saved permanently in a database
- Git and GitHub workflow
- Basic CI/CD concepts
