# JWT Authentication System - Full Stack

A complete full-stack authentication solution built with React, Node.js/Express, and SQLite. This project demonstrates user registration, secure login with JWT, session persistence, and protected routes.

## Features

- ✅ **User Registration** - Secure password hashing with bcrypt
- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **Login Form** - Email and password validation
- ✅ **Protected Dashboard** - Restricted access for logged-in users only
- ✅ **Session Persistence** - State persists after page refresh
- ✅ **Logout Functionality** - Clear session and local storage
- ✅ **CORS Enabled** - Secure cross-origin requests
- ✅ **Error Handling** - Graceful error messages and state management

## Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite3** - Database
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT generation and verification
- **CORS** - Cross-origin resource sharing

### Frontend

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Vite** - Build tool and development server
- **CSS3** - Styling

## Project Structure

```
FullStack3.8ass/
├── backend/
│   ├── server.js           # Main Express server
│   ├── package.json        # Backend dependencies
│   └── users.db           # SQLite database (auto-created)
│
└── frontend/
    ├── App.jsx             # Main App component with routing
    ├── AuthContext.jsx     # Authentication context
    ├── Login.jsx           # Login component
    ├── Register.jsx        # Registration component
    ├── Dashboard.jsx       # Protected dashboard
    ├── Home.jsx            # Home/landing page
    ├── ProtectedRoute.jsx  # Route guard component
    ├── main.jsx            # React entry point
    ├── index.html          # HTML template
    ├── vite.config.js      # Vite configuration
    ├── index.css           # Global styles
    ├── Auth.css            # Authentication pages styles
    ├── Dashboard.css       # Dashboard styles
    ├── Home.css            # Home page styles
    └── package.json        # Frontend dependencies
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Start the backend server:

```bash
npm start
```

The server will run on `http://localhost:5000`

**Development mode (with auto-reload):**

```bash
npm run dev
```

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

### Authentication Routes

#### Register

- **URL:** `POST /api/auth/register`
- **Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

- **Response:**

```json
{
  "message": "User registered successfully",
  "user": { "id": "uuid", "email": "john@example.com", "name": "John Doe" }
}
```

#### Login

- **URL:** `POST /api/auth/login`
- **Body:**

```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

- **Response:**

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": "uuid", "email": "john@example.com", "name": "John Doe" }
}
```

#### Get Current User

- **URL:** `GET /api/auth/me`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**

```json
{
  "user": { "id": "uuid", "email": "john@example.com", "name": "John Doe" }
}
```

#### Verify Token

- **URL:** `POST /api/auth/verify`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**

```json
{
  "valid": true,
  "user": { "id": "uuid", "email": "john@example.com" }
}
```

## How to Use

1. **Register a new account**
   - Go to `http://localhost:5173/register`
   - Fill in your name, email, and password
   - Click "Register"

2. **Login**
   - Go to `http://localhost:5173/login`
   - Enter your email and password
   - Click "Login"

3. **Access Dashboard**
   - After login, you'll be redirected to the dashboard
   - Your user information and token status are displayed
   - Open DevTools (F12) to view the JWT token in localStorage

4. **Session Persistence**
   - Refresh the page (Ctrl+R or Cmd+R)
   - You remain logged in because the token is stored in localStorage

5. **Logout**
   - Click the "Logout" button on the dashboard
   - You'll be redirected to the login page
   - localStorage is cleared

## How JWT Works in This Project

1. **Registration:** User password is hashed with bcrypt and stored securely
2. **Login:** Credentials are validated, and a JWT token is generated
3. **Storage:** Token is stored in localStorage along with user data
4. **API Calls:** Token is included in the `Authorization: Bearer <token>` header
5. **Verification:** Backend verifies token signature and expiration
6. **Session:** User remains logged in until token expires or logout is clicked

## LocalStorage Format

```javascript
// Token stored as
localStorage.setItem("token", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...");

// User data stored as
localStorage.setItem(
  "user",
  '{"id":"uuid","email":"user@example.com","name":"John Doe"}',
);
```

## JWT Structure

The JWT token contains:

- **Header:** Algorithm and token type
- **Payload:** User ID and email
- **Signature:** Ensures token hasn't been tampered with

To decode JWT tokens, use [jwt.io](https://jwt.io)

## Environment Variables

### Backend (.env - Optional)

```
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=5000
```

### Frontend (vite.config.js)

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

## Testing the Application

### Test Credentials

After registration, use your registered email and password.

### Test Scenarios

1. ✅ Register a new user
2. ✅ Login with valid credentials
3. ✅ Try login with invalid email/password (should show error)
4. ✅ Refresh page while logged in (should maintain session)
5. ✅ Try accessing `/dashboard` without login (should redirect to login)
6. ✅ Click logout and verify redirect to login page
7. ✅ Check localStorage before and after login

## Security Features

- **Password Hashing:** bcryptjs with salt rounds
- **JWT Token:** Secure, signed tokens with expiration
- **CORS:** Restricted to frontend origin
- **Input Validation:** Email and password validation on both frontend and backend
- **Protected Routes:** Unauthorized access redirects to login
- **Token Expiration:** JWTs expire after 24 hours

## Common Issues and Solutions

### Backend won't start

- Check if port 5000 is already in use
- Ensure all dependencies are installed: `npm install`

### CORS errors

- Verify frontend is running on `http://localhost:5173`
- Check that backend CORS configuration matches your frontend URL

### Token not persisting

- Check browser's localStorage settings
- Ensure cookies/storage is not blocked

### Protected route redirecting to login

- Verify token is stored in localStorage
- Check token hasn't expired (24 hours from login)
- Inspect network tab to see API responses

## Performance Optimization

For production:

1. Set a strong `JWT_SECRET`
2. Enable HTTPS
3. Use environment variables for sensitive data
4. Implement token refresh mechanism
5. Add rate limiting to API endpoints
6. Use production database (PostgreSQL, MySQL)

## Future Enhancements

- 🔄 Refresh token mechanism
- 📧 Email verification on registration
- 🔐 Two-factor authentication
- 👥 User profile management
- 📊 Admin dashboard
- 🔍 Search and filter functionality

## Troubleshooting

### Debug Mode

Open browser DevTools (F12) and check:

1. **Console Tab** - Look for JavaScript errors
2. **Network Tab** - Verify API requests and responses
3. **Storage Tab** - Check localStorage for token and user data

## License

MIT - Feel free to use this project for learning and development

## Questions or Issues?

Refer to the inline code comments for detailed explanations of each component and function.

---

**Happy Coding! 🚀**
