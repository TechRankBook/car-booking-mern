# Cab Booking Application - Architecture Plan

## Project Overview

A simple MERN stack web application for cab booking with the following features:
- User registration and login with JWT authentication
- Book a ride functionality
- View booking history
- Simple admin panel for managing bookings

**No external API integration** - All functionality is self-contained.

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js with Plain CSS |
| Backend | Node.js with Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT (JSON Web Tokens) |
| State Management | React Context API |

---

## System Architecture

```mermaid
flowchart TB
    subgraph Frontend [React Frontend]
        UI[User Interface]
        Context[Context API - Auth State]
        Services[API Service Layer]
    end
    
    subgraph Backend [Node.js Backend]
        Routes[Express Routes]
        Controllers[Controllers]
        Middleware[JWT Middleware]
        Models[Mongoose Models]
    end
    
    subgraph Database [MongoDB Atlas]
        DB[(MongoDB)]
    end
    
    UI --> Context
    Context --> Services
    Services -->|HTTP Requests| Routes
    Routes --> Middleware
    Middleware --> Controllers
    Controllers --> Models
    Models --> DB
```

---

## Database Schema Design

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,           // Full name
  email: String,          // Unique email
  password: String,       // Hashed password
  phone: String,          // Phone number
  role: String,           // 'user' or 'admin'
  createdAt: Date,
  updatedAt: Date
}
```

### Booking Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,       // Reference to User
  pickupLocation: {
    address: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  dropLocation: {
    address: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  vehicleType: String,    // 'sedan', 'suv', 'hatchback'
  fare: Number,           // Calculated fare
  distance: Number,       // Distance in km
  status: String,         // 'pending', 'confirmed', 'completed', 'cancelled'
  bookingDate: Date,
  bookingTime: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ BOOKING : creates
    
    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string phone
        string role
        date createdAt
        date updatedAt
    }
    
    BOOKING {
        ObjectId _id PK
        ObjectId userId FK
        object pickupLocation
        object dropLocation
        string vehicleType
        number fare
        number distance
        string status
        date bookingDate
        string bookingTime
        date createdAt
        date updatedAt
    }
```

---

## API Endpoints

### Authentication Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |

### Booking Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/bookings` | Create new booking | Private |
| GET | `/api/bookings` | Get all bookings for user | Private |
| GET | `/api/bookings/:id` | Get single booking | Private |
| PUT | `/api/bookings/:id/status` | Update booking status | Admin |
| DELETE | `/api/bookings/:id` | Cancel booking | Private |

### Admin Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/admin/users` | Get all users | Admin |
| GET | `/api/admin/bookings` | Get all bookings | Admin |
| GET | `/api/admin/dashboard` | Dashboard stats | Admin |

---

## Frontend Component Structure

```mermaid
flowchart TB
    subgraph App [App Component]
        Router[React Router]
    end
    
    Router --> AuthContext[Auth Context Provider]
    
    subgraph PublicRoutes [Public Routes]
        Login[Login Page]
        Register[Register Page]
    end
    
    subgraph PrivateRoutes [Private Routes - User]
        Dashboard[User Dashboard]
        BookRide[Book Ride Form]
        BookingHistory[Booking History]
        BookingDetail[Booking Detail]
    end
    
    subgraph AdminRoutes [Admin Routes]
        AdminDashboard[Admin Dashboard]
        AdminBookings[Manage Bookings]
        AdminUsers[Manage Users]
    end
    
    AuthContext --> PublicRoutes
    AuthContext --> PrivateRoutes
    AuthContext --> AdminRoutes
```

### Component Hierarchy

```
src/
|-- components/
|   |-- common/
|   |   |-- Navbar/
|   |   |-- Footer/
|   |   |-- Button/
|   |   |-- Input/
|   |   |-- Card/
|   |   |-- Loading/
|   |   |-- Alert/
|   |
|   |-- auth/
|   |   |-- LoginForm/
|   |   |-- RegisterForm/
|   |
|   |-- booking/
|   |   |-- BookingForm/
|   |   |-- BookingCard/
|   |   |-- BookingList/
|   |   |-- LocationInput/
|   |   |-- VehicleSelect/
|   |   |-- FareCalculator/
|   |
|   |-- admin/
|       |-- StatsCard/
|       |-- BookingTable/
|       |-- UserTable/
|
|-- pages/
|   |-- Home/
|   |-- Login/
|   |-- Register/
|   |-- Dashboard/
|   |-- BookRide/
|   |-- BookingHistory/
|   |-- BookingDetail/
|   |-- AdminDashboard/
|   |-- AdminBookings/
|   |-- AdminUsers/
|   |-- NotFound/
|
|-- context/
|   |-- AuthContext/
|
|-- services/
|   |-- api.js
|   |-- authService.js
|   |-- bookingService.js
|
|-- hooks/
|   |-- useAuth/
|   |-- useBookings/
|
|-- utils/
|   |-- validators.js
|   |-- formatters.js
|   |-- constants.js
|
|-- styles/
|   |-- global.css
|   |-- variables.css
|   |-- components/
|   |-- pages/
```

---

## Backend Folder Structure

```
server/
|-- config/
|   |-- db.js              // MongoDB connection
|   |-- jwt.js             // JWT config
|
|-- middleware/
|   |-- auth.js            // JWT verification middleware
|   |-- admin.js           // Admin role check middleware
|   |-- errorHandler.js    // Global error handler
|
|-- models/
|   |-- User.js
|   |-- Booking.js
|
|-- controllers/
|   |-- authController.js
|   |-- bookingController.js
|   |-- adminController.js
|
|-- routes/
|   |-- auth.js
|   |-- bookings.js
|   |-- admin.js
|
|-- utils/
|   |-- hashPassword.js
|   |-- comparePassword.js
|   |-- generateToken.js
|   |-- calculateFare.js
|
|-- validators/
|   |-- authValidator.js
|   |-- bookingValidator.js
|
|-- .env
|-- server.js              // Entry point
```

---

## Application Flow

### User Registration Flow
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant D as MongoDB
    
    U->>F: Fill registration form
    F->>F: Validate inputs
    F->>B: POST /api/auth/register
    B->>B: Hash password
    B->>D: Create user document
    D-->>B: User created
    B->>B: Generate JWT token
    B-->>F: Return token + user data
    F->>F: Store token in localStorage
    F->>F: Update auth context
    F-->>U: Redirect to dashboard
```

### Booking Flow
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant D as MongoDB
    
    U->>F: Enter pickup and drop locations
    U->>F: Select vehicle type
    F->>F: Calculate estimated fare
    U->>F: Confirm booking
    F->>B: POST /api/bookings
    Note over B: JWT token in header
    B->>B: Verify token
    B->>B: Calculate final fare
    B->>D: Create booking document
    D-->>B: Booking created
    B-->>F: Return booking details
    F-->>U: Show booking confirmation
```

---

## Fare Calculation Logic

Simple distance-based fare calculation without external APIs:

```javascript
// Base fare structure
const FARE_RATES = {
  sedan: { base: 50, perKm: 12 },
  suv: { base: 70, perKm: 15 },
  hatchback: { base: 40, perKm: 10 }
};

function calculateFare(distance, vehicleType) {
  const rate = FARE_RATES[vehicleType];
  return rate.base + (distance * rate.perKm);
}
```

**Note**: Distance will be manually entered by user or approximated based on location names (simple string matching for demo purposes).

---

## Authentication Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant DB as MongoDB
    
    C->>S: Login with email/password
    S->>DB: Find user by email
    DB-->>S: User document
    S->>S: Compare password hash
    alt Valid credentials
        S->>S: Generate JWT token
        S-->>C: Return token + user info
        C->>C: Store token in localStorage
    else Invalid credentials
        S-->>C: Return 401 error
    end
```

---

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cab-booking
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Implementation Steps

### Phase 1: Project Setup
1. Initialize backend with `npm init` and install dependencies
2. Set up MongoDB Atlas connection
3. Create basic Express server
4. Initialize React frontend with `create-react-app`
5. Set up project folder structure

### Phase 2: Backend Core
1. Create User model with password hashing
2. Create Booking model
3. Implement JWT authentication middleware
4. Create auth routes (register, login, get current user)
5. Create booking routes (CRUD operations)
6. Create admin routes

### Phase 3: Frontend Core
1. Set up React Router
2. Create Auth Context for state management
3. Build API service layer
4. Create common UI components
5. Build authentication pages (Login, Register)

### Phase 4: User Features
1. Build Dashboard page
2. Create Book Ride form with fare calculation
3. Build Booking History page
4. Create Booking Detail view

### Phase 5: Admin Features
1. Build Admin Dashboard with stats
2. Create Manage Bookings page
3. Create Manage Users page

### Phase 6: Polish and Testing
1. Add form validations
2. Implement error handling
3. Add loading states
4. Style all components
5. Test all user flows

---

## Dependencies

### Backend Dependencies
```json
{
  "express": "^4.18.2",
  "mongoose": "^7.x",
  "bcryptjs": "^2.3.0",
  "jsonwebtoken": "^9.0.0",
  "dotenv": "^16.0.0",
  "cors": "^2.8.5",
  "express-validator": "^7.0.0"
}
```

### Frontend Dependencies
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.x",
  "axios": "^1.6.0"
}
```

---

## Security Considerations

1. **Password Hashing**: Use bcryptjs for secure password storage
2. **JWT Tokens**: Include expiration time and secure secret
3. **Input Validation**: Validate all inputs on both frontend and backend
4. **Protected Routes**: Middleware to verify JWT for private routes
5. **Role-based Access**: Admin middleware to restrict admin routes
6. **CORS**: Configure CORS for frontend origin only

---

## Future Enhancements (Out of Scope)

- Real-time location tracking with WebSockets
- Google Maps API integration
- Payment gateway integration
- Email/SMS notifications
- Driver management system
- Ride scheduling feature

---

## Summary

This architecture provides a solid foundation for a simple MERN stack cab booking application. The design is:

- **Scalable**: Clear separation of concerns
- **Maintainable**: Well-organized folder structure
- **Simple**: No external API dependencies
- **Secure**: JWT authentication with password hashing
- **User-friendly**: Clean UI with proper feedback

The implementation can be done incrementally, starting with the core authentication and booking features, then adding admin functionality.