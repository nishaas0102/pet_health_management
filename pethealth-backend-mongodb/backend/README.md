# PetHealth Backend

Express 5 + MongoDB (Mongoose) REST API for the PetHealth React app, with user accounts (JWT).

## Structure

```
backend/
├── server.js                 # entry point: connect to MongoDB, start server
├── scripts/import-json.js    # copies old data/pethealth.json into MongoDB
├── src/
│   ├── app.js                # express app: middleware, routes, static dist, errors
│   ├── config/env.js         # env vars
│   ├── db/connect.js         # MongoDB connection
│   ├── db/seed.js            # sample data (used by POST /api/reset)
│   ├── models/               # Mongoose models: User, Pet, Record, Medicine, Reminder
│   ├── routes/               # URL -> controller mapping
│   ├── controllers/          # HTTP in/out only
│   ├── services/             # business rules + database queries
│   ├── middleware/           # auth (JWT), error handler, request logger
│   └── utils/
└── tests/api.test.js         # integration tests (need MongoDB running)
```

## Run

1. Make sure MongoDB is running (if MongoDB Compass can connect, it is).
2. Check `backend/.env`:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/pethealth
   JWT_SECRET=<long random string>
   ```
3. ```bash
   npm install
   npm run dev      # nodemon, http://localhost:3000
   npm start        # production
   npm test         # uses a temporary database, dropped afterwards
   ```

## Seeing your data in MongoDB Compass

Connect Compass to the same address as `MONGODB_URI` (e.g. `mongodb://127.0.0.1:27017`),
then open the **`pethealth`** database. Collections: `users`, `pets`, `records`, `medicines`, `reminders`.

## Moving old JSON data into MongoDB

If you used the earlier JSON-file version, put your old file at `backend/data/pethealth.json`, then:

```bash
npm run import:json
```

Accounts, pets, records, medicines and reminders are copied over (passwords stay hashed).
It is safe to run twice: nothing is duplicated.

## Authentication

Passwords are bcrypt-hashed; logins return a JWT (`Authorization: Bearer <token>`).
Each user only sees their own data. New accounts start empty;
`POST /api/reset` loads sample data for that user only.

| Method | Path | Description |
|---|---|---|
| POST | `/api/auth/register` | `{name, email, password}` (min 8 chars) -> `{token, user}` |
| POST | `/api/auth/login` | `{email, password}` -> `{token, user}` |
| GET | `/api/auth/me` | Current user (needs token) |

## API (all need the token except `/api/health`)

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/state` | Whole state (owner, pets, records, medicines, reminders) |
| PUT | `/api/owner` | Update owner `{name, role}` |
| POST | `/api/reset` / `/api/clear` | Load sample data / wipe the user's data |
| GET/POST | `/api/pets` | List / create (`name`, `species` required) |
| GET/PATCH/DELETE | `/api/pets/:id` | Read / update / delete (cascades to records, medicines, reminders) |
| GET/POST | `/api/records` | `?petId=` filter. Required: `petId`, `title`, `date` |
| GET/PATCH/DELETE | `/api/records/:id` | |
| GET/POST | `/api/medicines` | `?petId=` filter. Required: `petId`, `name` |
| GET/PATCH/DELETE | `/api/medicines/:id` | |
| GET/POST | `/api/reminders` | `?petId=` filter. Required: `petId`, `title`, `date` |
| GET/PATCH/DELETE | `/api/reminders/:id` | |
| PATCH | `/api/reminders/:id/toggle` | Flip `done` |

Errors are JSON: `{ "error": "message" }` with 400 / 401 / 404 / 409 / 500.
