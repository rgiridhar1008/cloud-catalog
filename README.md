# Intelligent Cloud Application Catalog System

A deployable full-stack project for managing cloud applications with a React frontend, a Node.js backend, and Amazon DynamoDB.

## Deployment Architecture

- Frontend: Azure App Service
- Backend API: Azure App Service
- Database: Amazon DynamoDB

This project is now set up for a server-based deployment flow.

## Features

- Application CRUD
- Search by name
- Filter by category
- Top 3 category-based recommendations
- Analytics dashboard
- DynamoDB integration

## Project Structure

```text
Cloud-App-Catalog/
  backend/
    src/
      appService.js
      config.js
      localServer.js
      seedSampleData.js
    sample-data/apps.json
    package.json
    .env.example
  frontend/
    src/
      App.jsx
      api.js
      components/
    server.js
    package.json
    .env.example
    .env.production.example
```

## Backend Setup

Create `backend/.env`:

```env
USE_MOCK_DATA=false
APPLICATIONS_TABLE=Applications
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=YOUR_ACCESS_KEY
AWS_SECRET_ACCESS_KEY=YOUR_SECRET_KEY
PORT=4000
CORS_ORIGIN=http://localhost:5173
```

Install and run:

```bash
cd backend
npm install
npm start
```

Test:

- `http://localhost:4000/health`
- `http://localhost:4000/getApps`
- `http://localhost:4000/analytics`

## DynamoDB Table

Create a table named `Applications` with:

- Partition key: `app_id`
- Type: `String`

## Seed Sample Data

Make sure `USE_MOCK_DATA=false`, then run:

```bash
cd backend
npm run seed
```

## Frontend Setup

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:4000
```

Install and run:

```bash
cd frontend
npm install
npm run dev
```

Open:

- `http://localhost:5173`

## Deploy Backend to Azure App Service

Deploy the `backend` folder as a Node.js web app.

Recommended Azure App Settings:

- `USE_MOCK_DATA=false`
- `APPLICATIONS_TABLE=Applications`
- `AWS_REGION=ap-south-1`
- `AWS_ACCESS_KEY_ID=...`
- `AWS_SECRET_ACCESS_KEY=...`
- `PORT=4000`
- `CORS_ORIGIN=https://YOUR_FRONTEND_APP.azurewebsites.net`

Startup command:

```text
npm start
```

Backend health check:

- `https://YOUR_BACKEND_APP.azurewebsites.net/health`

## Deploy Frontend to Azure App Service

Create `frontend/.env.production`:

```env
VITE_API_BASE_URL=https://YOUR_BACKEND_APP.azurewebsites.net
```

The frontend includes a small Express server in `frontend/server.js` so Azure App Service can serve the built React app directly.

Deploy the `frontend` folder as a second Node.js web app.

Startup command:

```text
npm start
```

The build runs automatically during install using `postinstall`.

Frontend health check:

- `https://YOUR_FRONTEND_APP.azurewebsites.net/health`

## Recommended Deployment Order

1. Create DynamoDB table
2. Configure backend `.env`
3. Run backend locally
4. Seed sample data
5. Deploy backend to Azure
6. Set frontend `.env.production`
7. Deploy frontend to Azure
8. Test full app

## Main Files

- Backend API: `backend/src/localServer.js`
- Backend DynamoDB logic: `backend/src/appService.js`
- Frontend app: `frontend/src/App.jsx`
- Frontend API client: `frontend/src/api.js`
