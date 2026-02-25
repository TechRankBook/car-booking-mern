# Cab Booking Application

A simple MERN stack web application for cab booking with user authentication, booking management, and admin panel.

## Features

- **User Authentication**: JWT-based registration and login
- **Book a Ride**: Simple 3-step booking process with fare calculation
- **Booking History**: View and manage all your bookings
- **Admin Panel**: Dashboard with stats, manage bookings and users

## Tech Stack

- **Frontend**: React.js with Plain CSS
- **Backend**: Node.js with Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure

```
cab-booking/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Auth context
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Express backend
│   ├── config/            # Database config
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   ├── server.js
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
cd cab-booking
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cab-booking
JWT_SECRET=your-super-secret-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Setup Frontend

```bash
cd ../client
npm install
```

Create a `.env` file in the client directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Running the Application

### Start the Backend Server

```bash
cd server
npm run dev    # Development with nodemon
# or
npm start      # Production
```

The server will run on `http://localhost:5000`

### Start the Frontend

```bash
cd client
npm start
```

The React app will run on `http://localhost:3000`

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create new booking |
| GET | `/api/bookings` | Get user's bookings |
| GET | `/api/bookings/:id` | Get single booking |
| DELETE | `/api/bookings/:id` | Cancel booking |
| POST | `/api/bookings/calculate-fare` | Calculate fare estimate |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Get dashboard stats |
| GET | `/api/admin/users` | Get all users |
| GET | `/api/admin/bookings` | Get all bookings |
| PUT | `/api/admin/bookings/:id/status` | Update booking status |

## Creating an Admin User

To create an admin user, you'll need to manually update the user's role in MongoDB:

1. Register a normal user through the app
2. Go to MongoDB Atlas (or your MongoDB client)
3. Find the user in the `users` collection
4. Update the `role` field from `"user"` to `"admin"`

```javascript
// In MongoDB shell or Atlas
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## Fare Calculation

The fare is calculated based on distance and vehicle type:

| Vehicle | Base Fare | Per Km Rate |
|---------|-----------|-------------|
| Sedan | ₹50 | ₹12/km |
| SUV | ₹70 | ₹15/km |
| Hatchback | ₹40 | ₹10/km |

**Formula**: `Fare = Base Fare + (Distance × Per Km Rate)`

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - Token expiration time (default: 7d)
- `NODE_ENV` - Environment (development/production)

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL

## Scripts

### Backend
- `npm start` - Start server
- `npm run dev` - Start with nodemon (hot reload)

### Frontend
- `npm start` - Start React development server
- `npm run build` - Build for production

## License

MIT