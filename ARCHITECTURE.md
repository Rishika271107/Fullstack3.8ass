# JWT Authentication Flow - Architecture Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              React Frontend (Port 5173)                   │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │  AuthContext                                         │ │   │
│  │  │  - user state                                       │ │   │
│  │  │  - login(email, password)                           │ │   │
│  │  │  - logout()                                         │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                           │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │   │
│  │  │ Home Page    │  │ Login Form   │  │  Dashboard   │   │   │
│  │  │ (Public)     │  │ (Public)     │  │  (Protected) │   │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘   │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │  localStorage                                        │ │   │
│  │  │  - token: "eyJhbGciOi..."                           │ │   │
│  │  │  - user: {"id": "...", "email": "..."}             │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────┘   │
│                            ▲                                      │
│                            │                                      │
│                     HTTP Requests with                            │
│                  Authorization: Bearer <token>                    │
│                            │                                      │
│                            ▼                                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │
                    Vite Proxy: /api → :5000
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│              Node.js/Express Backend (Port 5000)                │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Express Middleware                           │   │
│  │  - CORS (Allow: http://localhost:5173)                  │   │
│  │  - JSON Parser                                           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                    │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              API Routes                                  │   │
│  │  - POST   /api/auth/register → Create user             │   │
│  │  - POST   /api/auth/login → Generate JWT               │   │
│  │  - GET    /api/auth/me → Get user info                 │   │
│  │  - POST   /api/auth/verify → Verify token              │   │
│  │  - GET    /api/health → Health check                   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                    │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Security & Cryptography                     │   │
│  │  - bcryptjs: Password hashing                           │   │
│  │  - jsonwebtoken: JWT generation & verification          │   │
│  │  - Secret Key: "your_jwt_secret_key_..."               │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                    │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              SQLite Database (users.db)                  │   │
│  │  ┌────────────────────────────────────────────────────┐ │   │
│  │  │ Table: users                                       │ │   │
│  │  │ - id (UUID)                                        │ │   │
│  │  │ - email (UNIQUE)                                   │ │   │
│  │  │ - password (hashed with bcrypt)                    │ │   │
│  │  │ - name                                             │ │   │
│  │  │ - created_at (timestamp)                           │ │   │
│  │  └────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Authentication Flow Sequence

```
REGISTRATION FLOW:
─────────────────

User fills form       Browser              Backend           Database
     │                  │                     │                  │
     │─ Submit ──────> │                     │                  │
     │              (validation)             │                  │
     │                  │                     │                  │
     │──────────────────── POST /register ──> │                  │
     │                  │   {email, pass}    │                  │
     │                  │                     │── Hash Pwd ─────>│
     │                  │                     │<─ (bcrypt) ──────│
     │                  │                     │                  │
     │                  │                     │── Store user ───>│
     │                  │                     │<─ User Created ──│
     │                  │                     │                  │
     │                  │ {success message}  │                  │
     │<─ 201 Created ───|                     │                  │
     │                  │                     │                  │
     └─ Redirect to login                    │                  │
                        │                     │                  │


LOGIN FLOW:
──────────

User fills form       Browser              Backend           Database
     │                  │                     │                  │
     │─ Submit ──────> │                     │                  │
     │              (validation)             │                  │
     │                  │                     │                  │
     │──────────────────── POST /login ─────> │                  │
     │                  │   {email, pass}    │                  │
     │                  │                     │── Find user ───> │
     │                  │                     │<─ User data ─────│
     │                  │                     │                  │
     │                  │                     │── Compare Pwd    │
     │                  │                     │   (bcrypt)       │
     │                  │                     │                  │
     │              If valid:                │                  │
     │                  │                     │                  │
     │                  │                     │── Generate JWT ──│
     │                  │                     │   {Header}       │
     │                  │                     │   {Payload}      │
     │                  │                     │   {Signature}    │
     │                  │                     │                  │
     │                  │ {token, user data} │                  │
     │<─ 200 OK ────────|                     │                  │
     │                  │                     │                  │
     │── Save to localStorage                 │                  │
     │   token & user                         │                  │
     │                  │                     │                  │
     └─ Redirect to dashboard                │                  │


PROTECTED ROUTE ACCESS FLOW:
───────────────────────────

User creates request  Browser              Backend           Database
     │                  │                     │                  │
     │─ GET /api/me ─> │                     │                  │
     │                  │ (with token in      │                  │
     │                  │  Auth header)       │                  │
     │                  │                     │                  │
     │──────── GET /api/me ────────────────> │                  │
     │                  │  Bearer: <jwt>     │                  │
     │                  │                     │                  │
     │                  │                     │── Verify JWT ────│
     │                  │                     │   (Check sig)    │
     │                  │                     │   (Check exp)    │
     │                  │                     │                  │
     │              If valid:                │                  │
     │                  │                     │                  │
     │                  │                     │── Get user ────> │
     │                  │                     │<─ User data ─────│
     │                  │                     │                  │
     │                  │ {user info}        │                  │
     │<─ 200 OK ────────|                     │                  │
     │                  │                     │                  │
     └─ Update UI with user data            │                  │


LOGOUT FLOW:
───────────

User clicks logout    Browser              Backend
     │                  │                     │
     │─ logout() ────> │                     │
     │                  │                     │
     │── Clear localStorage                  │
     │   (remove token & user)                │
     │                  │                     │
     │── Clear user state (React)            │
     │                  │                     │
     │── Redirect to login                   │
     │                  │                     │
     │             (No API call needed)       │
     │                  │                     │
```

---

## JWT Token Structure

```javascript
// A JWT Token looks like:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMzQ1Njc4OTAiLCJlbWFpbCI6InVzZXJAZXhhbXBsZS5jb20iLCJpYXQiOjE2MjMwNDAwMDB9.signature...

// It has 3 parts separated by dots (.)

// HEADER.PAYLOAD.SIGNATURE
//   │       │       └─ Cryptographic signature
//   │       └─ Claims and user data
//   └─ Algorithm and token type

// HEADER (decoded):
{
  "alg": "HS256",      // Algorithm: HMAC SHA-256
  "typ": "JWT"         // Type: JSON Web Token
}

// PAYLOAD (decoded):
{
  "id": "user-uuid",   // User ID
  "email": "user@example.com",  // User email
  "iat": 1623040000,   // Issued at time
  "exp": 1623126400    // Expiration time (24 hours later)
}

// SIGNATURE:
// Generated using:
// HMACSHA256(
//   base64UrlEncode(header) + "." + base64UrlEncode(payload),
//   "your_jwt_secret_key_..."
// )
```

---

## Data Storage Locations

### Frontend - localStorage

```javascript
// After successful login, browser stores:

localStorage.token = "eyJhbGciOi..."; // JWT Token (48 hours)

localStorage.user = JSON.stringify({
  // User Info (for display)
  id: "550e8400-e29b-41d4-a716-446655440000",
  email: "user@example.com",
  name: "John Doe",
});
```

### Backend - SQLite Database

```sql
-- Table structure:
CREATE TABLE users (
  id TEXT PRIMARY KEY,                    -- UUID
  email TEXT UNIQUE NOT NULL,             -- Unique identifier
  password TEXT NOT NULL,                 -- bcrypt hashed
  name TEXT NOT NULL,                     -- Display name
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP -- Registration time
);

-- Example row:
INSERT INTO users VALUES (
  '550e8400-e29b-41d4-a716-446655440000',
  'user@example.com',
  '$2a$10$vI8asubPpMthUNUvvwKh2OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUW',  -- bcrypt hash
  'John Doe',
  '2024-01-15 10:30:00'
);
```

---

## Request/Response Examples

### Registration Request

```http
POST /api/auth/register HTTP/1.1
Host: localhost:5000
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Registration Response (Success)

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "message": "User registered successfully",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

### Login Request

```http
POST /api/auth/login HTTP/1.1
Host: localhost:5000
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Login Response (Success)

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCIsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTYyMzA0MDAwMCwiZXhwIjoxNjIzMTI2NDAwfQ.signature...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

### Protected Route Request

```http
GET /api/auth/me HTTP/1.1
Host: localhost:5000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCIsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSJ9.signature...
```

### Protected Route Response

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

---

## Error Responses

### Invalid Credentials

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "message": "Invalid email or password"
}
```

### Missing Fields

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "message": "Email and password are required"
}
```

### User Already Exists

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "message": "User already exists"
}
```

### Invalid Token

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "message": "Invalid token"
}
```

---

## Security Mechanisms

### 1. Password Security

- **Hashing**: bcrypt with salt rounds (10 rounds default)
- **Never stored in plain text**: Hashed before database storage
- **Comparison**: Uses bcrypt.compare() to verify

### 2. JWT Security

- **Signature**: HMAC-SHA256 ensures token wasn't tampered with
- **Secret Key**: Keeps signature secure
- **Expiration**: Token expires after 24 hours
- **Payload**: Contains user ID and email (no sensitive data)

### 3. Transport Security

- **CORS**: Restricted to frontend origin only
- **HTTP Headers**: Authorization header for token transmission
- **Origin Validation**: Server checks request origin

### 4. Client-Side Security

- **localStorage**: Only accessible to same-origin scripts
- **Token Refresh**: Implement refresh tokens for long sessions (optional)
- **XSS Protection**: React auto-escapes content

---

## Session Persistence Flow

```
User Login
    │
    ├─> JWT stored in localStorage
    ├─> User data stored in localStorage
    └─> User state updated in React
         │
         ├─> Page Refresh
         │    │
         │    ├─> AuthContext useEffect runs
         │    ├─> Reads localStorage on mount
         │    ├─> Sets user state from storage
         │    └─> No API call needed
         │
         └─> User remains logged in!
```

---

Generated with ❤️ for JWT Authentication Learning
