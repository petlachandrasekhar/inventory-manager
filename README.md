# Inventory Manager

A MERN inventory application for tracking items, suppliers, stock levels, and low-stock alerts.

## Requirements

- Node.js 18 or newer
- MongoDB local instance or MongoDB Atlas database

## Local setup

### Backend

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Update `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/inventory-manager
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

Start the API:

```powershell
npm run dev
```

The health endpoint is available at `http://localhost:5000/api/health`.

### Frontend

In a second terminal:

```powershell
cd client
npm install
Copy-Item .env.example .env
```

Set `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the client:

```powershell
npm run dev
```

## Production build

Build the frontend:

```powershell
cd client
npm run lint
npm run build
```

Run the backend in production mode after setting production environment variables:

```powershell
cd server
$env:NODE_ENV="production"
npm start
```

The backend uses Express CORS middleware for browser requests. The client API base URL comes from `VITE_API_URL`; it does not contain a deployment URL in source code.

## API overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/items`
- `POST /api/items`
- `PUT /api/items/:id`
- `PATCH /api/items/:id/stock`
- `DELETE /api/items/:id`
- `GET /api/items/low-stock`
- `GET /api/suppliers`
- `POST /api/suppliers`
- `PUT /api/suppliers/:id`
- `DELETE /api/suppliers/:id`

Protected endpoints require `Authorization: Bearer <token>`.

## Deployment options

The root `render.yaml` configures the backend as a Render web service. To deploy it,
push this repository to GitHub and create a Blueprint in Render from that repository.
Alternatively, create a Web Service and use these settings:

- Root Directory: `server`
- Build Command: `npm ci`
- Start Command: `npm start`

Set `MONGO_URI` to your MongoDB Atlas connection string and `JWT_SECRET` to a
long, random secret in the Render service's environment. Both are required for
the API to start; make sure your Atlas network access allows the Render service.
Render supplies `PORT` automatically. After deployment, verify
`https://<service-name>.onrender.com/api/health`.

The production frontend uses the Render API URL configured in
`client/src/services/api.js`. For local development, `client/.env` can set
`VITE_API_URL` (for example, `http://localhost:5000/api`).
