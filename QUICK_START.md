# 🚀 Quick Start Guide

Get the Feedback Tracker API running in 5 minutes!

## Prerequisites

- Node.js v14+ installed
- MongoDB Atlas account (free tier available at https://www.mongodb.com/cloud/atlas)
- npm or yarn

## Step 1: Install Dependencies (2 minutes)

```bash
cd "FEEDBACK TRACKER API"
npm install
```

## Step 2: Setup Environment (1 minute)

Copy the example file and edit it:

```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/feedback-tracker?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_at_least_32_chars_long
JWT_EXPIRY=7d
CORS_ORIGIN=http://localhost:3000
```

### Getting MongoDB Connection String:
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account → Create cluster
3. Go to Database → Connect → Connect Your Application
4. Copy connection string
5. Replace `<password>` with your database password

### Generate JWT Secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 3: Start the Server (30 seconds)

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

**Server running at:** `http://localhost:5000`

## Step 4: Test the API (1 minute)

### Option A: Using Postman (Recommended)
1. Download Postman from https://www.postman.com/downloads/
2. Open Postman
3. Click "Import" → "Upload Files"
4. Select `postman_collection.json` from project root
5. Start making requests!

### Option B: Using cURL

**Health Check:**
```bash
curl http://localhost:5000/health
```

**Register User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

You'll get a response with a token. Copy the token for the next request.

**Create Feedback:**
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Amazing API",
    "message": "This API is great!",
    "category": "feature-request",
    "rating": 5
  }'
```

**Get All Feedback:**
```bash
curl http://localhost:5000/api/feedback \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📚 Next Steps

### To Learn More:
- **Full Documentation**: Read [README.md](README.md)
- **API Endpoints**: See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)
- **Deployment**: See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
- **Sample Responses**: See [SAMPLE_RESPONSES.js](SAMPLE_RESPONSES.js)

### Common Commands:
```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Install new package
npm install package-name

# Remove package
npm uninstall package-name

# View installed packages
npm list
```

## 🎯 API Quick Reference

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login and get token
- `GET /api/auth/profile` - Get your profile

### Feedback
- `POST /api/feedback` - Create feedback
- `GET /api/feedback` - Get all feedback
- `GET /api/feedback/:id` - Get one feedback
- `PUT /api/feedback/:id` - Update feedback
- `DELETE /api/feedback/:id` - Delete feedback (admin only)
- `GET /api/feedback/stats/summary` - Get statistics

### Query Parameters for Getting Feedback
```
?category=bug                    # Filter by category
?status=open                     # Filter by status
?search=login                    # Search by title/message
?sort=latest                     # Sort: latest, oldest, highest-rating, lowest-rating
?page=1&limit=10                 # Pagination
```

Combine them: `?category=bug&status=open&search=login&sort=latest&page=1&limit=10`

## 🔍 Useful Endpoints for Testing

**Check if server is running:**
```
GET http://localhost:5000/health
```

**View API documentation:**
```
GET http://localhost:5000/api
```

## ❌ Troubleshooting

### "Port 5000 already in use"
Change PORT in `.env` file:
```env
PORT=5001
```

### "Cannot find module 'express'"
Run npm install:
```bash
npm install
```

### "MongoError: connect ECONNREFUSED"
- Check MONGODB_URI in `.env`
- Verify IP is whitelisted in MongoDB Atlas
- Check internet connection

### "Invalid token" Error
- Token may have expired (default: 7 days)
- Login again to get new token
- Update Authorization header with new token

### "Feedback not found"
- Feedback ID may be incorrect
- Check you're using the right ID from response
- Feedback may have been deleted

## 📦 Project Structure

```
├── config/          # Configuration files
├── controllers/     # Business logic
├── middleware/      # Express middleware
├── models/         # Database schemas
├── routes/         # API routes
├── services/       # Helper services
├── utils/          # Utility functions
├── server.js       # Main entry point
└── package.json    # Dependencies
```

## 🔐 Security Tips

- Keep `.env` file private (never commit to git)
- Use strong JWT_SECRET (32+ characters)
- Change database password regularly
- Use HTTPS in production
- Update dependencies: `npm audit fix`

## 📱 Ready to Deploy?

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for step-by-step instructions to deploy to:
- Render (recommended)
- Heroku
- AWS
- DigitalOcean

## 💡 Tips

1. **Use Postman** - Import the collection for easy testing
2. **Check Logs** - Terminal shows request logs and errors
3. **Read Comments** - Each file has helpful comments explaining the code
4. **Start Simple** - Test registration → login → create feedback
5. **Use Pagination** - Always paginate large datasets

## 🆘 Need Help?

1. Check [README.md](README.md) for detailed documentation
2. Review [SAMPLE_RESPONSES.js](SAMPLE_RESPONSES.js) for examples
3. Check error messages in terminal
4. Verify `.env` variables are set correctly
5. Make sure MongoDB is accessible

## 🎉 You're All Set!

Your Feedback Tracker API is running! Start building! 🚀

---

**Happy Coding!**
