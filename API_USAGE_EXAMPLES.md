# API Usage Examples

Comprehensive examples of how to use the Feedback Tracker API with real-world scenarios.

## Table of Contents
1. [Authentication Examples](#authentication-examples)
2. [Feedback CRUD Examples](#feedback-crud-examples)
3. [Filtering & Searching Examples](#filtering--searching-examples)
4. [Advanced Usage](#advanced-usage)
5. [Error Handling Examples](#error-handling-examples)

---

## Authentication Examples

### Example 1: Register New User

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "password": "securePass123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "role": "user",
      "createdAt": "2024-01-01T10:30:00.000Z",
      "updatedAt": "2024-01-01T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImVtYWlsIjoiYWxpY2VAZXhhbXBsZS5jb20iLCJyb2xlIjoidXNlciIsImlhdCI6MTcwNDEwNjYwMCwiZXhwIjoxNzA0NzExMTAwfQ.xyz123"
  }
}
```

**Next Steps:**
- Save the token from the response
- Use it for all subsequent API calls in the Authorization header

---

### Example 2: Login Existing User

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "securePass123"
  }'
```

**Response:** Same as registration response

**Using in Postman:**
1. In Postman, go to "Tests" tab
2. Add this script to save token:
```javascript
if (pm.response.code === 200) {
  var jsonData = pm.response.json();
  pm.environment.set("token", jsonData.data.token);
}
```
3. This automatically sets the token for all subsequent requests

---

### Example 3: Get User Profile

**Request:**
```bash
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "message": "Profile fetched successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "role": "user",
      "createdAt": "2024-01-01T10:30:00.000Z",
      "updatedAt": "2024-01-01T10:30:00.000Z"
    }
  }
}
```

---

## Feedback CRUD Examples

### Example 4: Create Feedback - Bug Report

**Request:**
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Login form validation error",
    "message": "When I enter an invalid email like \"test@\" the form still allows submission. Should validate email format before sending to server.",
    "category": "bug",
    "rating": 3
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback created successfully",
  "data": {
    "feedback": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Login form validation error",
      "message": "When I enter an invalid email like \"test@\" the form still allows submission...",
      "category": "bug",
      "rating": 3,
      "status": "open",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Alice Johnson",
        "email": "alice@example.com"
      },
      "createdAt": "2024-01-01T11:00:00.000Z",
      "updatedAt": "2024-01-01T11:00:00.000Z"
    }
  }
}
```

---

### Example 5: Create Feedback - Feature Request

**Request:**
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Add dark mode support",
    "message": "It would be great to have a dark mode option. The interface is bright and tiring on the eyes during night time. A toggle in settings would be perfect.",
    "category": "feature-request",
    "rating": 5
  }'
```

---

### Example 6: Get All Feedback (Simple)

**Request:**
```bash
curl http://localhost:5000/api/feedback \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback fetched successfully",
  "data": {
    "feedbacks": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Login form validation error",
        "message": "When I enter an invalid email...",
        "category": "bug",
        "rating": 3,
        "status": "open",
        "createdBy": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "Alice Johnson",
          "email": "alice@example.com"
        },
        "createdAt": "2024-01-01T11:00:00.000Z",
        "updatedAt": "2024-01-01T11:00:00.000Z"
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

---

### Example 7: Get Single Feedback

**Request:**
```bash
curl http://localhost:5000/api/feedback/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:** Returns the single feedback object

---

### Example 8: Update Feedback Status

**Request:**
```bash
curl -X PUT http://localhost:5000/api/feedback/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in-progress",
    "message": "This is now being worked on. Updated the message with more details about the issue."
  }'
```

**Response:** Returns updated feedback object

---

### Example 9: Delete Feedback (Admin Only)

**Request (Admin user only):**
```bash
curl -X DELETE http://localhost:5000/api/feedback/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback deleted successfully",
  "data": {}
}
```

---

## Filtering & Searching Examples

### Example 10: Filter by Category - All Bugs

**Request:**
```bash
curl "http://localhost:5000/api/feedback?category=bug" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Use Cases:**
- Get all bug reports: `?category=bug`
- Get all feature requests: `?category=feature-request`
- Get all improvement suggestions: `?category=improvement`

---

### Example 11: Filter by Status - Open Issues

**Request:**
```bash
curl "http://localhost:5000/api/feedback?status=open" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Available Statuses:**
- `open` - Not yet started
- `in-progress` - Currently being worked on
- `resolved` - Fixed but not closed
- `closed` - Completed and closed

---

### Example 12: Search by Title/Message

**Request:**
```bash
curl "http://localhost:5000/api/feedback?search=login" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response includes all feedback with "login" in title or message**

---

### Example 13: Sort by Latest

**Request:**
```bash
curl "http://localhost:5000/api/feedback?sort=latest" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Sort Options:**
- `latest` - Most recent first
- `oldest` - Oldest first
- `highest-rating` - Best rated first
- `lowest-rating` - Lowest rated first

---

### Example 14: Sort by Highest Rating

**Request:**
```bash
curl "http://localhost:5000/api/feedback?sort=highest-rating" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Advanced Usage

### Example 15: Combine Multiple Filters

**Request:**
```bash
curl "http://localhost:5000/api/feedback?category=bug&status=open&search=login&sort=latest&page=1&limit=5" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**This returns:**
- Only bugs (`category=bug`)
- That are open (`status=open`)
- Containing "login" in title/message
- Sorted by latest first
- First page with 5 results per page

---

### Example 16: Pagination - Get Page 2

**Request:**
```bash
curl "http://localhost:5000/api/feedback?page=2&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response includes:**
```json
{
  "pagination": {
    "total": 25,
    "page": 2,
    "limit": 10,
    "pages": 3
  }
}
```

**Pagination Tips:**
- Default limit is 10
- Maximum safe limit is 100
- Use `page` starting from 1
- Calculate offset: `(page - 1) * limit`

---

### Example 17: Get Feedback Statistics

**Request:**
```bash
curl http://localhost:5000/api/feedback/stats/summary \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "message": "Stats fetched successfully",
  "data": {
    "totalFeedback": 42,
    "byCategory": [
      {"_id": "bug", "count": 15},
      {"_id": "feature-request", "count": 12},
      {"_id": "improvement", "count": 10},
      {"_id": "documentation", "count": 3},
      {"_id": "other", "count": 2}
    ],
    "byStatus": [
      {"_id": "open", "count": 20},
      {"_id": "in-progress", "count": 15},
      {"_id": "resolved", "count": 5},
      {"_id": "closed", "count": 2}
    ],
    "averageRating": 4.1
  }
}
```

---

## Error Handling Examples

### Example 18: Missing Required Fields

**Request (missing title):**
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Missing title field",
    "category": "bug",
    "rating": 4
  }'
```

**Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "title": "Title is required"
  }
}
```

---

### Example 19: Invalid Rating (Outside 1-5 Range)

**Request:**
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "message": "Test message",
    "category": "bug",
    "rating": 10
  }'
```

**Response:**
```json
{
  "success": false,
  "message": "Feedback validation failed",
  "errors": "Rating must be between 1 and 5"
}
```

---

### Example 20: Missing Authentication Token

**Request (no Authorization header):**
```bash
curl http://localhost:5000/api/feedback
```

**Response:**
```json
{
  "success": false,
  "message": "Authorization token is missing"
}
```

---

### Example 21: Invalid Token

**Request:**
```bash
curl http://localhost:5000/api/feedback \
  -H "Authorization: Bearer invalid_token_123"
```

**Response:**
```json
{
  "success": false,
  "message": "Invalid or expired token",
  "error": "jwt malformed"
}
```

---

### Example 22: Unauthorized - Non-Admin Deleting Feedback

**Request (regular user trying to delete):**
```bash
curl -X DELETE http://localhost:5000/api/feedback/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer REGULAR_USER_TOKEN"
```

**Response:**
```json
{
  "success": false,
  "message": "You are not authorized to perform this action"
}
```

---

### Example 23: Not Found - Deleted Feedback

**Request:**
```bash
curl http://localhost:5000/api/feedback/507f1f77bcf86cd799999999 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": false,
  "message": "Feedback not found"
}
```

---

## JavaScript Fetch Examples

### Example 24: Register with Fetch

```javascript
async function registerUser() {
  const response = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'securePassword123'
    })
  });

  const data = await response.json();
  if (data.success) {
    localStorage.setItem('token', data.data.token);
    console.log('Registration successful!');
  } else {
    console.error('Registration failed:', data.message);
  }
}
```

---

### Example 25: Create Feedback with Fetch

```javascript
async function createFeedback() {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/feedback', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: 'Great API!',
      message: 'This API is working perfectly.',
      category: 'feature-request',
      rating: 5
    })
  });

  const data = await response.json();
  if (data.success) {
    console.log('Feedback created:', data.data.feedback);
  } else {
    console.error('Error:', data.message);
  }
}
```

---

### Example 26: Get Feedback with Query Parameters

```javascript
async function getFeedbackFiltered() {
  const token = localStorage.getItem('token');
  const params = new URLSearchParams({
    category: 'bug',
    status: 'open',
    sort: 'latest',
    page: 1,
    limit: 10
  });

  const response = await fetch(
    `http://localhost:5000/api/feedback?${params}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
      }
    }
  );

  const data = await response.json();
  console.log('Feedbacks:', data.data.feedbacks);
  console.log('Pagination:', data.data.pagination);
}
```

---

## TypeScript Examples

### Example 27: Typed API Call

```typescript
interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface Feedback {
  _id: string;
  title: string;
  message: string;
  category: string;
  rating: number;
  status: string;
  createdBy: User;
}

async function getFeedback(token: string): Promise<Feedback[]> {
  const response = await fetch('http://localhost:5000/api/feedback', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (!response.ok) throw new Error('Failed to fetch');
  
  const { data } = await response.json();
  return data.feedbacks;
}
```

---

## Best Practices

1. **Always store token securely** - Use localStorage or sessionStorage (not in plain JS in production)
2. **Handle errors gracefully** - Check `success` field and error messages
3. **Use pagination** - Don't fetch all data at once
4. **Cache results** - Reduce unnecessary API calls
5. **Add request timeout** - Prevent hanging requests
6. **Validate input** - Check data before sending
7. **Use HTTPS in production** - Never send tokens over HTTP

---

**Happy API usage! 🎉**
