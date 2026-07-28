# Basic Chat App

A simple real-time chat application built with Express + Socket.IO on the server and React + Socket.IO client on the frontend.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start both frontend and backend:
   ```bash
   npm run dev
   ```
3. Open the frontend at http://localhost:5173 and the backend health check at http://localhost:3001/health

## Deployment notes

- Frontend: deploy the client folder on Netlify as a Vite app.
- Backend: deploy the server folder on Render as a Node.js web service.
- Set the frontend environment variable `VITE_SOCKET_URL` to the Render backend URL.
