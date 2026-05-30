# Feedback Tracker API

A scalable, production-ready backend API for a Feedback Tracker application built with Node.js, Express.js, MongoDB, and Mongoose.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Authorization](#authorization)
- [Filtering, Searching & Sorting](#filtering-searching--sorting)
- [Pagination](#pagination)
- [Error Handling](#error-handling)
- [Security Features](#security-features)
- [Deployment Guide](#deployment-guide)
- [Sample API Responses](#sample-api-responses)

## Features

✅ **JWT Authentication** - Secure user registration and login with JWT tokens  
✅ **Role-Based Authorization** - Admin-specific operations like feedback deletion  
✅ **Password Security** - bcryptjs for secure password hashing  
✅ **Professional MVC Architecture** - Clean separation of concerns  
✅ **CRUD Operations** - Full Create, Read, Update, Delete functionality  
✅ **Advanced Filtering** - Filter by category and status  
✅ **Search Functionality** - Search feedback by title and message  
✅ **Sorting Options** - Sort by latest, oldest, highest rating, lowest rating  
✅ **Pagination** - Efficient data retrieval with cursor-based pagination  
✅ **Security Middleware** - Helmet, CORS, Rate Limiting  
✅ **Error Handling** - Centralized error handler with validation  
✅ **Environment Variables** - Secure configuration with dotenv  
✅ **MongoDB Integration** - MongoDB Atlas cloud database support  
✅ **Async/Await** - Clean asynchronous code with error handling  
✅ **Proper HTTP Status Codes** - RESTful API standards  
✅ **Request Validation** - Input validation on all endpoints  
✅ **API Documentation** - Built-in API documentation endpoint  

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, bcryptjs, express-rate-limit
- **Validation**: express-validator
- **Environment**: dotenv
- **Development**: nodemon

## Project Structure

```
feedback-tracker-api/
├── config/
│   ├── database.js           # MongoDB connection configuration
│   └── constants.js          # Application constants and enums
├── controllers/
│   ├── authController.js     # Authentication logic (register, login)
│   └── feedbackController.js # Feedback CRUD operations
├── middleware/
│   ├── authMiddleware.js           # JWT verification
│   ├── authorizationMiddleware.js  # Role-based access control
│   ├── errorHandler.js             # Centralized error handling
│   ├── loggerMiddleware.js         # Request/response logging
│   └── notFoundMiddleware.js       # 404 handler
├── models/
│   ├── User.js               # User schema with bcrypt hashing
│   └── Feedback.js           # Feedback schema with indexes
├── routes/
│   ├── authRoutes.js         # Authentication routes
│   └── feedbackRoutes.js     # Feedback routes
├── services/
│   └── validationService.js  # Validation utility functions
├── utils/
│   └── responseUtils.js      # Response formatting utilities
├── server.js                 # Main application entry point
├── package.json              # Project dependencies
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)
- Postman or similar API testing tool

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/feedback-tracker-api.git
cd feedback-tracker-api
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create Environment File

```bash
cp .env.example .env
```

Edit `.env` and fill in your configuration values (see Configuration section below).

### Step 4: Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

## Configuration

Edit your `.env` file with the following variables:

```env
# Server Configuration
PORT=5000                              # Server port
NODE_ENV=development                   # Environment (development/production)

# MongoDB Configuration
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/feedback-tracker?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_key_min_32_chars    # JWT secret key
JWT_EXPIRY=7d                          # Token expiration time

# CORS Configuration
CORS_ORIGIN=http://localhost:3000      # Allowed origins
```

### Getting MongoDB URI

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Go to Database > Connect > Connect your application
4. Copy the connection string and replace username and password
5. Paste into `MONGODB_URI`

### Generating JWT Secret

Generate a secure secret key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Running the Server

### Development Mode (with auto-restart)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

### Check Server Health

```bash
curl http://localhost:5000/health
```

## API Endpoints

### Base URL

```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. Register User

```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-01T10:30:00Z",
      "updatedAt": "2024-01-01T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. Login User

```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:** Same as register response

#### 3. Get Profile

```http
GET /auth/profile
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile fetched successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-01T10:30:00Z",
      "updatedAt": "2024-01-01T10:30:00Z"
    }
  }
}
```

### Feedback Endpoints

#### 1. Create Feedback

```http
POST /feedback
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Bug in login form",
  "message": "The login form doesn't validate email properly",
  "category": "bug",
  "rating": 4
}
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback created successfully",
  "data": {
    "feedback": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Bug in login form",
      "message": "The login form doesn't validate email properly",
      "category": "bug",
      "rating": 4,
      "status": "open",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-01T11:00:00Z",
      "updatedAt": "2024-01-01T11:00:00Z"
    }
  }
}
```

#### 2. Get All Feedback

```http
GET /feedback?category=bug&status=open&search=login&sort=latest&page=1&limit=10
Authorization: Bearer {token}
```

**Query Parameters:**
- `category` - Filter by: bug, feature-request, improvement, documentation, other
- `status` - Filter by: open, in-progress, resolved, closed
- `search` - Search term (searches in title and message)
- `sort` - Sort by: latest, oldest, highest-rating, lowest-rating
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 10)

**Response:**
```json
{
  "success": true,
  "message": "Feedback fetched successfully",
  "data": {
    "feedbacks": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Bug in login form",
        "message": "The login form doesn't validate email properly",
        "category": "bug",
        "rating": 4,
        "status": "open",
        "createdBy": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "John Doe",
          "email": "john@example.com"
        },
        "createdAt": "2024-01-01T11:00:00Z",
        "updatedAt": "2024-01-01T11:00:00Z"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

#### 3. Get Single Feedback

```http
GET /feedback/:id
Authorization: Bearer {token}
```

#### 4. Update Feedback

```http
PUT /feedback/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated title",
  "message": "Updated message",
  "status": "in-progress",
  "rating": 5
}
```

**Note:** Users can only update their own feedback. Admins can update any feedback.

#### 5. Delete Feedback

```http
DELETE /feedback/:id
Authorization: Bearer {token}
```

**Note:** Only admins can delete feedback.

#### 6. Get Feedback Statistics

```http
GET /feedback/stats/summary
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Stats fetched successfully",
  "data": {
    "totalFeedback": 25,
    "byCategory": [
      { "_id": "bug", "count": 10 },
      { "_id": "feature-request", "count": 8 },
      { "_id": "improvement", "count": 7 }
    ],
    "byStatus": [
      { "_id": "open", "count": 12 },
      { "_id": "in-progress", "count": 8 },
      { "_id": "resolved", "count": 5 }
    ],
    "averageRating": 4.2
  }
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### How to use:

1. **Register or Login** to get a token
2. **Include the token** in the `Authorization` header for protected routes

**Header Format:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Expiration

- Default: 7 days
- Configure in `.env` with `JWT_EXPIRY`

## Authorization

The API implements role-based authorization:

### User Roles

- **user** - Can create feedback, view all feedback, update own feedback
- **admin** - Can do everything including delete any feedback

### Protected Operations

| Operation | Required Role |
|-----------|---------------|
| Create Feedback | user or admin |
| View Feedback | user or admin |
| Update Own Feedback | user or admin |
| Update Any Feedback | admin |
| Delete Feedback | admin |

## Filtering, Searching & Sorting

### Filtering by Category

```
GET /feedback?category=bug
```

Available categories: `bug`, `feature-request`, `improvement`, `documentation`, `other`

### Filtering by Status

```
GET /feedback?status=open
```

Available statuses: `open`, `in-progress`, `resolved`, `closed`

### Search by Title or Message

```
GET /feedback?search=login
```

Searches in both title and message fields (case-insensitive)

### Sorting Options

```
GET /feedback?sort=latest
```

Available sorts:
- `latest` - Most recent first
- `oldest` - Oldest first
- `highest-rating` - Highest rating first
- `lowest-rating` - Lowest rating first

### Combine Filters

```
GET /feedback?category=bug&status=open&search=login&sort=latest
```

## Pagination

Default pagination: 10 records per page

### Parameters

- `page` - Page number (default: 1)
- `limit` - Records per page (default: 10, max: 100)

### Example

```
GET /feedback?page=2&limit=5
```

**Response includes:**
```json
{
  "pagination": {
    "total": 50,
    "page": 2,
    "limit": 5,
    "pages": 10
  }
}
```

## Error Handling

The API returns consistent error responses with appropriate HTTP status codes.

### Error Response Format

```json
{
  "success": false,
  "message": "Error message describing the issue",
  "errors": {
    "field": "Field-specific error message"
  }
}
```

### Common HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - No permission to access resource |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error - Server error |

### Error Examples

**Missing Required Field:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": "Email is required",
    "password": "Password is required"
  }
}
```

**Unauthorized Access:**
```json
{
  "success": false,
  "message": "You are not authorized to perform this action"
}
```

**Resource Not Found:**
```json
{
  "success": false,
  "message": "Feedback not found"
}
```

## Security Features

### 1. Password Security

- Passwords hashed with bcryptjs (10 salt rounds)
- Never stored in plain text
- Never returned in API responses

### 2. JWT Token Security

- Secure token generation with configurable expiry
- Token verification on all protected routes
- Tokens cannot be modified without the secret key

### 3. Helmet Security Headers

- Sets various HTTP headers for security
- Protects against common attacks (XSS, clickjacking, etc.)

### 4. CORS Protection

- Configurable allowed origins
- Prevents unauthorized cross-origin requests

### 5. Rate Limiting

- 100 requests per 15 minutes per IP
- Prevents brute force attacks and DDoS

### 6. Input Validation

- All inputs validated and sanitized
- Prevents SQL injection and XSS attacks
- Email format validation

### 7. Role-Based Authorization

- Admin operations restricted to admin users
- Users can only modify their own content

### 8. Error Handling

- Proper error messages without exposing sensitive info
- Stack traces hidden in production

## Deployment Guide

### Deploy to Render

Render is a modern platform for hosting applications with free tier support.

#### Step 1: Prepare for Deployment

1. Push your code to GitHub
2. Ensure `.env` is in `.gitignore`
3. Create `.env.production` locally for reference

#### Step 2: Create Render Account

1. Go to [Render.com](https://render.com)
2. Sign up with GitHub account
3. Click "Connect GitHub"

#### Step 3: Deploy

1. Click "New +" and select "Web Service"
2. Select your GitHub repository
3. Configure:
   - **Name**: feedback-tracker-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

#### Step 4: Add Environment Variables

1. Go to Service Settings > Environment
2. Add all variables from `.env.example`
3. Ensure `MONGODB_URI` points to MongoDB Atlas

#### Step 5: Deploy

Click "Deploy Service" - Render will build and deploy your app

#### Step 6: Get Your URL

Once deployed, your API will be available at:
```
https://your-service-name.onrender.com
```

### Environment Variables for Render

```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/feedback-tracker
JWT_SECRET=your_secure_secret_key_here
JWT_EXPIRY=7d
CORS_ORIGIN=https://your-frontend-url.com
```

### Other Deployment Options

- **Heroku** - `git push heroku main`
- **AWS** - EC2, Elastic Beanstalk, or Lambda
- **DigitalOcean** - App Platform or Droplets
- **Vercel** - Serverless functions
- **Railway.app** - Modern alternative to Heroku

## Sample API Responses

### Success Response Format

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    "key": "value"
  }
}
```

### Error Response Format

```json
{
  "success": false,
  "message": "Something went wrong",
  "errors": {
    "field": "Error details"
  }
}
```

### List Response with Pagination

```json
{
  "success": true,
  "message": "Data fetched successfully",
  "data": {
    "items": [...],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 10,
      "pages": 10
    }
  }
}
```

## Development Best Practices

1. **Always use environment variables** - Never hardcode sensitive data
2. **Validate all inputs** - Protect against malicious data
3. **Use try-catch blocks** - Handle errors gracefully
4. **Add meaningful comments** - Document complex logic
5. **Test thoroughly** - Use Postman to test all endpoints
6. **Follow REST principles** - Use correct HTTP methods and status codes
7. **Version your API** - Plan for future changes
8. **Monitor logs** - Keep track of server activities

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For issues and questions, please open an issue on GitHub.

---

**Happy Coding! 🚀**
