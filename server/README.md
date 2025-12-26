This is a minimal Express backend for the PBL project.

Endpoints:
- GET /api/health -> { status: "ok" }
- POST /api/ambulance/login -> { unitId, password } -> { success, token }
- POST /api/ambulance/location -> { unitId, lat, lng, timestamp } -> { success }

To run (from project root):

1. Install dependencies (adds express and cors):

   npm install

2. Start the backend:

   npm run backend

The backend listens on port 4000 by default. This is a simple mock server — replace auth and persistence with a real database and secure auth in production.

Optional: MongoDB
------------------
If you want the backend to use MongoDB for authentication, set the `MONGODB_URI` environment variable before starting the server. Example:

```powershell
$env:MONGODB_URI = "mongodb://localhost:27017/pbl"
npm run backend
```

If the server cannot connect to the MongoDB instance, it will continue running in fallback (mock) mode so it won't block your development flow.

Registering test users
----------------------
If you run with MongoDB enabled you can create a test ambulance user with:

```powershell
curl -X POST http://localhost:4000/api/ambulance/register -H "Content-Type: application/json" -d '{"unitId":"AMB-101","password":"ambulance","name":"Demo Paramedic"}'
```

When DB is not connected the register endpoint will return a success payload but will not persist data.

JWT and secrets
---------------
This server issues a signed JSON Web Token (JWT) on successful login. By default a development secret is used. To use a custom secret set the `JWT_SECRET` environment variable before starting the server:

```powershell
$env:JWT_SECRET = "your-strong-secret"
npm run backend
```

Keep the secret safe; in production use a secure, unpredictable secret and rotate it when necessary.
