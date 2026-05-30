# Feedback Tracker API - Project Structure Guide

## 📁 Complete Project Structure

```
feedback-tracker-api/
│
├── 📂 config/
│   ├── database.js              # MongoDB connection configuration
│   └── constants.js             # Application-wide constants and enums
│
├── 📂 controllers/
│   ├── authController.js        # Authentication handlers (register, login, profile)
│   └── feedbackController.js    # Feedback CRUD operations and statistics
│
├── 📂 middleware/
│   ├── authMiddleware.js        # JWT verification middleware
│   ├── authorizationMiddleware.js # Role-based access control
│   ├── errorHandler.js          # Centralized error handling
│   ├── loggerMiddleware.js      # Request/response logging
│   └── notFoundMiddleware.js    # 404 handler
│
├── 📂 models/
│   ├── User.js                  # User schema with password hashing
│   └── Feedback.js              # Feedback schema with indexes
│
├── 📂 routes/
│   ├── authRoutes.js            # Authentication endpoints
│   └── feedbackRoutes.js        # Feedback CRUD endpoints
│
├── 📂 services/
│   └── validationService.js     # Input validation utilities
│
├── 📂 utils/
│   └── responseUtils.js         # Response formatting helpers
│
├── 📄 server.js                 # Main application entry point
├── 📄 package.json              # Project dependencies
├── 📄 .env.example              # Environment variables template
├── 📄 .gitignore                # Git ignore rules
├── 📄 README.md                 # Comprehensive documentation
├── 📄 DEPLOYMENT_GUIDE.md       # Step-by-step deployment guide
├── 📄 SAMPLE_RESPONSES.js       # Sample API responses
└── 📄 postman_collection.json   # Postman collection for testing
```

## 📋 File Descriptions

### Config Files

#### `config/database.js`
- Handles MongoDB connection using Mongoose
- Connects to MongoDB Atlas
- Provides error handling for connection failures
- Used in server.js during startup

#### `config/constants.js`
- HTTP status codes (200, 201, 400, 401, 403, 404, 409, 500)
- Error messages (standard error texts)
- Success messages (operation completion texts)
- Feedback statuses (open, in-progress, resolved, closed)
- Feedback categories (bug, feature-request, improvement, documentation, other)
- User roles (admin, user)
- Used throughout the application for consistency

### Controllers

#### `controllers/authController.js`
**Exports:**
- `register(req, res, next)` - POST /api/auth/register
  - Creates new user account
  - Hashes password with bcryptjs
  - Generates JWT token
  - Returns token and user data

- `login(req, res, next)` - POST /api/auth/login
  - Authenticates user
  - Compares passwords with bcrypt
  - Generates JWT token
  - Returns token and user data

- `getProfile(req, res, next)` - GET /api/auth/profile
  - Returns current logged-in user profile
  - Requires authentication

#### `controllers/feedbackController.js`
**Exports:**
- `createFeedback(req, res, next)` - POST /api/feedback
  - Creates new feedback entry
  - Validates input
  - Associates feedback with user

- `getAllFeedback(req, res, next)` - GET /api/feedback
  - Retrieves all feedback with advanced filtering
  - Supports: category, status, search, sort, pagination
  - Includes pagination metadata

- `getFeedbackById(req, res, next)` - GET /api/feedback/:id
  - Retrieves single feedback by ID
  - Populates creator information

- `updateFeedback(req, res, next)` - PUT /api/feedback/:id
  - Updates existing feedback
  - Only creator or admin can update
  - Validates updated fields

- `deleteFeedback(req, res, next)` - DELETE /api/feedback/:id
  - Deletes feedback (admin only)
  - Authorization check

- `getFeedbackStats(req, res, next)` - GET /api/feedback/stats/summary
  - Returns statistics: total count, breakdown by category/status, average rating

### Middleware Files

#### `middleware/authMiddleware.js`
- Verifies JWT token from Authorization header
- Extracts user info from token
- Protects routes requiring authentication
- Returns 401 if token missing or invalid

#### `middleware/authorizationMiddleware.js`
- Checks user role against required roles
- Returns 403 if user lacks required role
- Used for admin-only operations

#### `middleware/errorHandler.js`
- Centralized error handling
- Handles Mongoose validation errors
- Handles JWT errors
- Formats error responses consistently
- Logs errors to console

#### `middleware/loggerMiddleware.js`
- Logs incoming requests with timestamp
- Logs response status codes
- Useful for debugging and monitoring

#### `middleware/notFoundMiddleware.js`
- Handles requests to non-existent routes
- Returns 404 status with message

### Model Files

#### `models/User.js`
**Schema Fields:**
- `name`: String (required, 2-50 chars)
- `email`: String (required, unique, validated)
- `password`: String (required, 6+ chars, hashed, not returned)
- `role`: String (admin or user, default: user)
- `timestamps`: createdAt, updatedAt

**Methods:**
- `comparePassword(enteredPassword)` - Compares entered password with hashed
- `toJSON()` - Returns user without password field

**Pre-hooks:**
- Hashes password before saving if modified

#### `models/Feedback.js`
**Schema Fields:**
- `title`: String (required, 5-100 chars)
- `message`: String (required, 10-5000 chars)
- `category`: String (enum: bug, feature-request, improvement, documentation, other)
- `rating`: Number (required, 1-5)
- `status`: String (open, in-progress, resolved, closed, default: open)
- `createdBy`: ObjectId (reference to User, required)
- `timestamps`: createdAt, updatedAt

**Indexes:**
- Compound index on createdBy and createdAt for user feedback queries
- Compound index on category and status for filtering
- Text index on title for searching

### Route Files

#### `routes/authRoutes.js`
- `POST /api/auth/register` - Public
- `POST /api/auth/login` - Public
- `GET /api/auth/profile` - Protected

#### `routes/feedbackRoutes.js`
- `POST /api/feedback` - Protected
- `GET /api/feedback` - Protected (with query params for filtering)
- `GET /api/feedback/stats/summary` - Protected
- `GET /api/feedback/:id` - Protected
- `PUT /api/feedback/:id` - Protected
- `DELETE /api/feedback/:id` - Protected (admin only)

### Service & Utility Files

#### `services/validationService.js`
**Exports:**
- `validateRequiredFields(data, fields)` - Checks required fields
- `validateEmail(email)` - Validates email format
- `validateRating(rating)` - Validates rating (1-5)
- `sanitizeInput(input)` - Sanitizes user input (XSS prevention)

#### `utils/responseUtils.js`
**Exports:**
- `sendSuccessResponse(res, statusCode, message, data)` - Sends success response
- `sendErrorResponse(res, statusCode, message, errors)` - Sends error response
- `formatPagination(total, page, limit)` - Formats pagination data

### Main Files

#### `server.js`
- Main application entry point
- Sets up Express server
- Configures all middleware
- Connects to database
- Sets up routes
- Starts server on specified port
- Handles unhandled errors

#### `package.json`
**Scripts:**
- `npm start` - Run in production
- `npm run dev` - Run with nodemon in development
- `npm test` - Placeholder for tests

**Dependencies:**
- express: Web framework
- mongoose: MongoDB ODM
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- dotenv: Environment variables
- helmet: Security headers
- cors: Cross-origin requests
- express-rate-limit: Rate limiting
- express-validator: Input validation

**DevDependencies:**
- nodemon: Auto-reload during development

#### `.env.example`
Template for environment variables:
- PORT
- NODE_ENV
- MONGODB_URI
- JWT_SECRET
- JWT_EXPIRY
- CORS_ORIGIN
- SMTP settings (for future use)

#### `.gitignore`
Ignores:
- node_modules/
- .env files
- IDE configurations
- Logs
- Build outputs
- OS files

### Documentation Files

#### `README.md`
Comprehensive guide including:
- Features list
- Technology stack
- Project structure
- Installation steps
- Configuration guide
- API endpoints documentation
- Authentication/Authorization
- Filtering, searching, sorting, pagination
- Error handling
- Security features
- Deployment guide
- Development best practices

#### `DEPLOYMENT_GUIDE.md`
Step-by-step deployment guide:
- Pre-deployment checklist
- Render deployment
- Heroku deployment
- AWS deployment
- DigitalOcean deployment
- Post-deployment verification
- Monitoring and maintenance
- Common issues and solutions
- Security checklist
- Performance optimization

#### `SAMPLE_RESPONSES.js`
Examples of all API responses:
- Successful responses with sample data
- Error responses with error codes
- Pagination examples
- Statistics examples

#### `postman_collection.json`
Complete Postman collection:
- Authentication endpoints
- CRUD operations
- Advanced filtering
- Sorting and searching
- Statistics
- Health check
- Pre-configured variables

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your values
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Server runs on:**
   ```
   http://localhost:5000
   ```

5. **Test with Postman:**
   - Import `postman_collection.json`
   - Update base_url and token variables
   - Start testing endpoints

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/user),
  createdAt: Date,
  updatedAt: Date
}
```

### Feedbacks Collection
```javascript
{
  _id: ObjectId,
  title: String,
  message: String,
  category: String,
  rating: Number (1-5),
  status: String,
  createdBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Implementation

✅ Password hashing with bcryptjs  
✅ JWT token-based authentication  
✅ Role-based authorization  
✅ Input validation and sanitization  
✅ CORS protection  
✅ Rate limiting  
✅ Helmet security headers  
✅ Error handling without sensitive info  
✅ Environment variables for secrets  

## 📈 Scalability Features

✅ Database indexing for performance  
✅ Pagination for large datasets  
✅ Filtering and searching  
✅ Sorting capabilities  
✅ Modular architecture  
✅ Separation of concerns (MVC)  
✅ Reusable middleware  
✅ Service layer for business logic  

## 🧪 Testing Endpoints

All endpoints are documented in postman_collection.json and can be tested directly.

**Key Test Scenarios:**
1. User registration and login
2. JWT token validation
3. Feedback CRUD operations
4. Filtering by category/status
5. Searching by title
6. Sorting by latest/rating
7. Pagination
8. Authorization (admin vs user)
9. Error handling
10. Rate limiting

---

**Build and maintain with confidence! 🎉**
