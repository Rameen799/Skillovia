# Skillovia - Learning Platform

A modern learning platform for AI, Web Development, and Cloud Computing with a blackish/blue neon theme.

## Features

- **User Authentication**: Register, Login, and Logout
- **Course Management**: Three courses - AI, Web Development, Cloud Computing
- **User Dashboard**: 
  - Learning roadmaps
  - Interactive chatbot
  - Quiz section
  - Progress tracking
- **Admin Dashboard**: View all users and platform statistics
- **Modern UI**: Blackish/blue neon theme with smooth animations

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: Session-based with bcrypt password hashing

## Setup Instructions

### Prerequisites

- Node.js installed
- MongoDB running locally (or MongoDB Atlas connection string)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running:
```bash
# If using local MongoDB
mongod
```

3. Initialize the database with courses and admin user:
```bash
npm run init-db
```

4. Start the server:
```bash
npm start
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

## Default Admin Credentials

- Email: `admin@skillovia.com`
- Password: `admin123`

## Project Structure

```
skillovia/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── adminController.js    # Admin operations
│   ├── authController.js     # Authentication
│   ├── courseController.js   # Course operations
│   ├── quizController.js     # Quiz operations
│   ├── progressController.js # Progress tracking
│   └── chatbotController.js  # Chatbot functionality
├── middlewares/
│   └── authMiddleware.js     # Authentication middleware
├── models/
│   ├── User.js              # User model
│   ├── Course.js            # Course model
│   ├── Quiz.js              # Quiz model
│   ├── QuizAttempt.js       # Quiz attempt model
│   └── Progress.js          # Progress model
├── public/
│   ├── index.html           # Home page
│   ├── login.html           # Login page
│   ├── register.html        # Register page
│   ├── courses.html         # Courses page
│   ├── dashboard.html       # User dashboard
│   ├── admin.html           # Admin dashboard
│   ├── style.css            # Main stylesheet
│   └── js/
│       ├── auth.js          # Authentication logic
│       ├── courses.js       # Courses page logic
│       ├── dashboard.js     # Dashboard logic
│       ├── admin.js         # Admin dashboard logic
│       └── main.js          # Main page logic
├── routes/
│   ├── auth.js              # Auth routes
│   ├── course.js            # Course routes
│   ├── quiz.js              # Quiz routes
│   ├── progress.js          # Progress routes
│   ├── admin.js             # Admin routes
│   └── chatbot.js           # Chatbot routes
├── scripts/
│   └── initDB.js            # Database initialization
└── server.js                # Main server file
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/check-auth` - Check authentication status

### Courses
- `GET /api/courses/` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses/:id/start` - Start a course

### Quiz
- `GET /api/quiz/course/:courseId` - Get quiz for course
- `POST /api/quiz/submit` - Submit quiz
- `GET /api/quiz/results/:courseId` - Get quiz results

### Progress
- `GET /api/progress/user` - Get user progress
- `POST /api/progress/update` - Update progress
- `GET /api/progress/dashboard-stats` - Get dashboard statistics

### Chatbot
- `POST /api/chatbot/chat` - Send message to chatbot

### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/stats` - Get platform statistics (admin only)

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Courses**: View available courses on the courses page
3. **Start Learning**: Click "Start Learning" on any course
4. **Dashboard**: Access your dashboard to see:
   - Overview of your progress
   - Roadmaps for each course
   - Quizzes to test your knowledge
   - Chatbot for help
   - Progress tracking
5. **Admin Dashboard**: Admins can view all users and platform statistics

## Notes

- Make sure MongoDB is running before starting the server
- Run `npm run init-db` to initialize the database with courses and admin user
- The admin user is created automatically on database initialization
- Passwords are hashed using bcrypt
- Sessions are used for authentication

## License

ISC

