# Boo Assignment

A small Express + EJS application using Mongoose models (User, Profile, Comment) and Jest/Supertest tests. The project uses an in-memory MongoDB (mongodb-memory-server) for tests and local runs, so no external MongoDB is required by default.

---

## 🔧 Prerequisites

- Node.js (v14+ recommended)
- pnpm (preferred) or npm

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

---

## ⚙️ Setup

1. Clone the repo and install dependencies:

```bash
pnpm install
# or
npm install
```

2. Create an environment file for development (optional):

```bash
cp env.example .env.dev
# edit .env.dev if you need to change defaults (port, initDBData, etc.)
```

> The project uses `mongodb-memory-server` by default via `database/connectDB`, so a local MongoDB server is not required to run the app or tests.

---

## 🚀 Running the app

Start the development server (uses `nodemon`):

```bash
pnpm run dev
# or
npm run dev
```

By default the app listens on the port set in `.env.dev` or `PORT` (defaults to `3000`). Open `http://localhost:3000` to view the app.

---

## ✅ Tests

Tests are written using **Jest** and **Supertest**, and the test environment uses an in-memory MongoDB via `mongodb-memory-server`.

Run the full test suite:

```bash
pnpm test
# or
npm test
```

Run a single test file:

```bash
pnpm test -- __tests__/users.test.js
```

Run tests that match a name/pattern:

```bash
pnpm test -- -t "User API"
```

Notes:
- The `test` script in `package.json` uses `dotenv -e .env.dev -- jest --passWithNoTests` so the `.env.dev` file is loaded during tests if present.
- Test setup/teardown is handled in `testSetup.js` which starts and stops the in-memory MongoDB for tests.

---

## 📂 Project Structure (high level)

- `app.js` - Express app and routes
- `server.js` - starts the server and initializes DB data
- `database/` - Mongoose models and in-memory DB helpers
- `routes/` - route handlers for profile, users, comments
- `__tests__/` - Jest test files
- `views/` - EJS templates

---

## 💡 Contributions

Feel free to open issues or send a PR. If you add features that require external services, update the README with how to configure them.

---

If you want, I can add a short section with examples of API requests (curl/supertest) or a `Makefile` / `scripts` to simplify common tasks. 👍
