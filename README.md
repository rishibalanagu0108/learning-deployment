# User Profile App

A simple full-stack app to add and view user profiles. Built with a vanilla JS frontend, a Node.js/Express backend, and MongoDB running in Docker.

## Project Structure

```
project/
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── backend/
│   ├── server.js
│   ├── User.js
│   ├── package.json
│   └── .env
└── mongo.yaml
```

## Tech Stack

- Frontend: HTML, CSS, Vanilla JS
- Backend: Node.js, Express, Mongoose
- Database: MongoDB (Docker)
- DB UI: Mongo Express (Docker)

## Prerequisites

- [Docker](https://www.docker.com/)
- [Node.js](https://nodejs.org/) (v18+)

## Getting Started

### 1. Start MongoDB and Mongo Express

```bash
docker compose -f mongo.yaml up -d
```

| Service       | URL                          |
|---------------|------------------------------|
| MongoDB       | `mongodb://localhost:27017`  |
| Mongo Express | `http://localhost:8081`      |

### 2. Configure the Backend

Create a `.env` file inside the `backend/` folder:

```env
PORT=3000
MONGO_URI=mongodb://admin:password@localhost:27017/userprofiledb?authSource=admin
```

### 3. Start the Backend

```bash
cd backend
npm install
npm start
```

Backend runs at `http://localhost:3000`.

### 4. Open the Frontend

Open `frontend/index.html` directly in your browser — no build step needed.

## API Endpoints

| Method | Endpoint | Description       |
|--------|----------|-------------------|
| POST   | /users   | Save a new user   |
| GET    | /users   | Fetch all users   |

### Request Body (POST /users)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890"
}
```

## Stopping the Containers

```bash
# Stop containers
docker compose -f mongo.yaml down

# Stop and remove volume (wipes DB data)
docker compose -f mongo.yaml down -v
```
