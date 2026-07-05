# SmartPay Guardian - AI Payment Protection Backend

SmartPay Guardian is a production-grade, secure backend service built with **Node.js, Express.js, PostgreSQL, and Prisma ORM** to enable intent-aware AI payment protection for digital banking.

---

## 🏗️ Architecture Design Patterns

The backend implements **Clean Architecture** and SOLID principles to ensure the project remains modular and scalable:

```mermaid
graph TD
    Client[React Mobile Frontend] -->|HTTP Requests| Router[Express Routing Layer]
    Router -->|Validate Inputs| Validators[Express Validators]
    Validators -->|Process Request| Controllers[Controllers Layer]
    Controllers -->|Business Logic| Services[AI / Core Services Layer]
    Services -->|Data Queries| Repositories[Repository Layer]
    Repositories -->|Prisma Client| DB[(PostgreSQL Database)]
```

* **Controllers**: Receive HTTP requests, delegate work to services, and send standard JSON envelopes. Keep business logic decoupled.
* **Services**: Core business logic modules (AI Risk Engine, Payments, Biometrics, Recovery trackers). Completely independent of routing frameworks.
* **Repositories**: Decouples Prisma operations, handling raw data accesses and transactions blocks.
* **Middleware**: Security parameters (Helmet, CORS, Rate Limiters), JWT validation, and central error parsing.

---

## 📂 Project Structure

```bash
backend/
├── prisma/
│   ├── schema.prisma     # PostgreSQL data models & constraints
│   └── seed.js           # Database development seeder
├── src/
│   ├── config/           # DB connections configuration
│   ├── controllers/      # Route coordinators
│   ├── middleware/       # JWT guards, rate limiters, error catchers
│   ├── repositories/     # Data query classes (Repository pattern)
│   ├── routes/           # REST endpoints mapping
│   ├── services/         # AI Risk models and core payment scripts
│   ├── utils/            # Custom errors, formatting envelopes
│   ├── validators/       # Request body schemas checks
│   ├── app.js            # Express bootstrap setup
│   └── server.js         # Port listener bootstrapping
├── tests/
│   └── aiService.test.js # AI engine unit tests
├── Dockerfile
├── docker-compose.yml
└── package.json
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

| Key | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Listening Port | `5000` |
| `DATABASE_URL` | PostgreSQL DB url | `postgresql://postgres:postgres@localhost:5432/smartpay_guardian?schema=public` |
| `REDIS_URL` | Redis URL | `redis://localhost:6379` |
| `JWT_SECRET` | Secret token signature | `sbi_guardian_secure_access_secret_token_10283` |
| `JWT_REFRESH_SECRET`| Refresh token signature | `sbi_guardian_refresh_access_secret_token_98471` |
| `JWT_EXPIRY` | JWT Access Token Expiry | `15m` |
| `JWT_REFRESH_EXPIRY`| JWT Refresh Token Expiry| `7d` |

---

## 🚀 Running Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client
```bash
npx prisma generate
```

### 3. Run Database Migrations & Seeds
If your database is running, execute:
```bash
npx prisma migrate dev
npx prisma db seed
```

### 4. Start Development Server
```bash
npm run dev
```
* **API base path**: `http://localhost:5000/api`
* **Swagger Documentation**: `http://localhost:5000/api-docs`

### 5. Run Unit Tests
To run the offline AI telemetry engine unit checks:
```bash
node tests/aiService.test.js
```

---

## 🐳 Running with Docker

Boot up Node app, Postgres db, and Redis cache automatically in containers:
```bash
docker-compose up --build
```
This binds:
* Backend HTTP Node API to `localhost:5000`
* PostgreSQL container listener to `localhost:5432`
* Redis container listener to `localhost:6379`
