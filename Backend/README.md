# Tanalysis Backend

Express + SQL Server backend for authentication, accounts, and trade management APIs.

## Tech Stack

- Node.js + Express
- Microsoft SQL Server (`mssql` + `msnodesqlv8`)
- JWT authentication
- Nodemailer (password recovery)
- Gemini API integration for trade import from image

## Prerequisites

- Node.js 18+
- SQL Server running locally
- ODBC Driver 17 for SQL Server installed

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in `Backend/` with:

```env
PORT=5000
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

3. Ensure SQL Server is available and the database schema is applied (`schema.sql`).

4. Start the server:

```bash
node src/Server.js
```

Server runs at: `http://localhost:5000`

## API Routes

### User Routes (`/api/users`)

- `POST /register`
- `POST /login`
- `POST /forgot-password`
- `POST /reset-password`
- `POST /logout`

### Trade Routes (`/api/trades`)

- `POST /` (protected)
- `GET /:userId` (protected)
- `POST /import` (protected)

### Account Routes (`/api/accounts`)

- `GET /:userId` (protected)
- `POST /` (protected)
- `PATCH /:accountId/status` (protected)
- `DELETE /:accountId` (protected)

## Notes

- Database connection is currently configured in `src/config/db.js` for local SQL Server.
- If you want `npm start` to work from `Backend/`, update the script to `node src/Server.js` in `package.json`.