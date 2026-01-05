# Node.js MongoDB Redis API

Production-ready Node.js backend with Express, MongoDB, Redis, and JWT authentication.

## Features

- ✅ Express.js with ESM (JavaScript)
- ✅ MongoDB with Mongoose
- ✅ Redis for caching and token blacklist
- ✅ JWT authentication
- ✅ bcrypt password hashing
- ✅ Docker & Docker Compose support

## Quick Start

### Using Docker (Recommended)

1. Update `.env` file with your JWT_SECRET:

```bash
JWT_SECRET=your-super-secret-key-here
```

2. Start all services:

```bash
docker compose up -d
```

3. The API will be available at `http://localhost:3000`

### Local Development

1. Install dependencies:

```bash
npm install
```

2. Make sure MongoDB and Redis are running locally

3. Update `.env` file if needed

4. Start the server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## API Endpoints

### Authentication

- `POST /auth/register` - Register a new user

  ```json
  {
    "email": "user@example.com",
    "password": "securepassword",
    "name": "John Doe"
  }
  ```

- `POST /auth/login` - Login user

  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```

- `POST /auth/logout` - Logout (requires Bearer token)
  ```
  Authorization: Bearer <token>
  ```

### User Endpoints (Require Authentication)

- `GET /me` - Get current user profile

  ```
  Authorization: Bearer <token>
  ```

- `PUT /me` - Update current user profile

  ```
  Authorization: Bearer <token>
  Content-Type: application/json

  {
    "name": "Updated Name"
  }
  ```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `REDIS_URI` - Redis connection string
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRES_IN` - JWT expiration time (default: 24h)

## Security Features

- Passwords are hashed with bcrypt (NEVER encrypted)
- JWT tokens are blacklisted in Redis on logout
- User data is cached in Redis with TTL
- No sensitive data in API responses
- Proper error handling

## Docker Services

- **MongoDB**: Port 27017, persistent volume
- **Redis**: Port 6379, no persistence (cache only)
- **API**: Port 3000

## Project Structure

```
.
├── src/
│   ├── config/
│   │   ├── database.js      # MongoDB connection
│   │   └── redis.js         # Redis connection
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── requireAuth.js   # JWT + Redis blacklist check
│   ├── models/
│   │   └── User.js          # Mongoose User schema
│   ├── routes/
│   │   ├── auth.js
│   │   └── user.js
│   ├── utils/
│   │   └── jwt.js           # JWT utilities
│   └── server.js            # Main entry point
├── .env
├── .gitignore
├── Dockerfile
├── docker-compose.yml
└── package.json
```
