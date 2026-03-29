# Quick Start Guide

## One-Command Setup (Windows)

If you have Node.js installed, run these commands in two separate terminals:

### Terminal 1: Backend Setup

```bash
cd backend
npm install
npm start
```

Backend will be running on: http://localhost:5000

### Terminal 2: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will be running on: http://localhost:5173

## Step-by-Step Quick Test

1. **Register a new account**
   - Go to http://localhost:5173/register
   - Enter: Name, Email, Password
   - Click Register

2. **Login**
   - Go to http://localhost:5173/login
   - Use your registered email and password
   - Click Login

3. **Verify JWT in localStorage**
   - Press F12 to open DevTools
   - Go to Storage → localStorage
   - See "token" and "user" keys

4. **Test Session Persistence**
   - Refresh the page (Ctrl+R)
   - You should still be logged in

5. **Test Logout**
   - Click the Logout button
   - localStorage keys are cleared
   - You're redirected to login

## API Endpoints Summary

| Method | Endpoint             | Description           |
| ------ | -------------------- | --------------------- |
| POST   | `/api/auth/register` | Create new account    |
| POST   | `/api/auth/login`    | Login and get JWT     |
| GET    | `/api/auth/me`       | Get current user info |
| POST   | `/api/auth/verify`   | Verify token validity |
| GET    | `/api/health`        | Check backend status  |

## Debugging Tips

- **Check backend is running:** Visit http://localhost:5000/api/health
- **Check frontend dev server:** Visit http://localhost:5173
- **View network requests:** Use DevTools Network tab
- **Check token:** DevTools → Storage → localStorage
- **View error messages:** Check browser console (F12)

## Common Passwords for Testing

Since passwords must be at least 6 characters:

- `password123`
- `test1234`
- `SecurePass99`

## Database Note

SQLite database is auto-created on first run at:
`backend/users.db`

No additional database setup needed!

---

You're all set! Start building your JWT authentication system! 🚀
