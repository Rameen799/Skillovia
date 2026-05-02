# Quick Start Guide

## Important: How to Run the Application

This is a **Node.js backend application**, not a static HTML site. You **cannot** use VS Code's "Go Live" extension or similar static file servers.

### Steps to Run:

1. **Install Dependencies** (if not done):
   ```bash
   npm install
   ```

2. **Start MongoDB** (if using local MongoDB):
   - Make sure MongoDB is installed and running
   - Or use MongoDB Atlas and update the connection string in `config/db.js`

3. **Initialize Database** (first time only):
   ```bash
   npm run init-db
   ```
   This creates:
   - Admin user (email: `admin@skillovia.com`, password: `admin123`)
   - Three courses with roadmaps and quizzes

4. **Start the Server**:
   ```bash
   npm start
   ```
   Or:
   ```bash
   node server.js
   ```

5. **Open Browser**:
   Navigate to: `http://localhost:3000`

## Troubleshooting

### Server Crashes
- **Check MongoDB**: Make sure MongoDB is running
- **Check Port**: Port 3000 might be in use. Change it in `server.js` or set `PORT` environment variable
- **Check Dependencies**: Run `npm install` again

### Cannot See Pages
- **Use Node.js server**: Don't use "Go Live" or static file servers
- **Check Console**: Look for error messages in the terminal
- **Check Browser Console**: Open Developer Tools (F12) and check for JavaScript errors

### Database Connection Errors
- The server will start even if MongoDB isn't running (for frontend testing)
- For full functionality, make sure MongoDB is running
- Update connection string in `config/db.js` if using MongoDB Atlas

### Common Issues

1. **"Cannot find module" errors**: Run `npm install`
2. **Port already in use**: Change PORT in `server.js` or kill the process using port 3000
3. **MongoDB connection fails**: Check if MongoDB is running or update connection string

## Testing

- **Home Page**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Courses**: http://localhost:3000/courses
- **Dashboard**: http://localhost:3000/dashboard (requires login)
- **Admin**: http://localhost:3000/admin (requires admin login)


