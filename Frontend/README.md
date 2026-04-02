# Tanalysis Frontend

React + Vite frontend for Tanalysis trading journal, account management, and analytics dashboard.

## Tech Stack

- React 19
- Redux Toolkit + React Redux
- React Router
- Vite
- Tailwind CSS
- Recharts

## Prerequisites

- Node.js 18+
- Backend API running (default: `http://localhost:5000`)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The app uses relative API paths:

- `/api/users`
- `/api/trades`
- `/api/accounts`

Configure your dev/prod environment so these routes proxy to the backend service.

## Main Modules

- Auth (register, login, logout, reset password)
- Trades (add trades, import from image, view history)
- Accounts (add/update/delete accounts)
- Dashboard and analytics views
