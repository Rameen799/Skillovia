# How to Run Skillovia - IMPORTANT! ⚠️

## ❌ DO NOT use "Go Live" or "Live Server"

**This is a Node.js backend application**, not a static website. "Go Live" extensions won't work because:
- They only serve static HTML files
- This app needs the Express server running
- API routes won't work without the backend
- Authentication requires server-side sessions

## ✅ Correct Way to Run:

### Option 1: Using Terminal (Recommended)

1. **Open Terminal in VS Code**: 
   - Press `Ctrl + ~` (backtick) or `View > Terminal`

2. **Install dependencies** (first time only):
   ```bash
   npm install
   ```

3. **Start MongoDB** (if using local MongoDB):
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas (cloud)

4. **Initialize database** (first time only):
   ```bash
   npm run init-db
   ```

5. **Start the server**:
   ```bash
   npm start
   ```
   OR
   ```bash
   node server.js
   ```

6. **Open browser**:
   - Go to: `http://localhost:3000`
   - The server must be running for the website to work!

### Option 2: Using VS Code Debugger

1. **Press F5** or go to `Run > Start Debugging`
2. Select "Launch Skillovia Server"
3. The server will start automatically
4. Open browser to `http://localhost:3000`

### Option 3: Using NPM Scripts

1. Open Terminal: `Ctrl + ~`
2. Run: `npm start`
3. Server starts automatically with nodemon (auto-restarts on changes)

## 🔍 How to Know It's Working:

When the server starts, you should see:
```
✅ Server running on http://localhost:3000
📝 Make sure MongoDB is running for full functionality
🌐 Open http://localhost:3000 in your browser
```

## 🐛 Troubleshooting:

### Server Won't Start:
- Check if port 3000 is already in use
- Make sure all dependencies are installed: `npm install`
- Check for error messages in the terminal

### "Cannot find module" errors:
```bash
npm install
```

### MongoDB Connection Error:
- The server will still start, but database features won't work
- Make sure MongoDB is running
- Or update connection string in `config/db.js`

### Page Shows "Cannot GET /":
- Make sure the server is running
- Check the terminal for errors
- Restart the server

## 📝 Quick Start Commands:

```bash
# Install dependencies
npm install

# Initialize database (first time)
npm run init-db

# Start server
npm start

# Then open: http://localhost:3000
```

## 🎯 Remember:

- ✅ Use `npm start` or `node server.js`
- ❌ Don't use "Go Live" or "Live Server"
- ✅ Server must be running for website to work
- ✅ Open `http://localhost:3000` in your browser


