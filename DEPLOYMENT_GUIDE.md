# Deployment Checklist & Guide

A comprehensive checklist for preparing and deploying the Feedback Tracker API to production.

## Pre-Deployment Checklist

### Code Quality
- [ ] All code is properly formatted and commented
- [ ] No console.log() statements left in production code
- [ ] Error handling is implemented for all routes
- [ ] Input validation is in place for all endpoints
- [ ] Security vulnerabilities have been reviewed
- [ ] No sensitive information is hardcoded

### Environment Setup
- [ ] `.env` file is created with all required variables
- [ ] `.env` is added to `.gitignore`
- [ ] `.env.example` is updated with current variables
- [ ] All environment variables are documented in README

### Database
- [ ] MongoDB Atlas cluster is created
- [ ] Database connection string is tested locally
- [ ] Database backups are configured (if applicable)
- [ ] Indexes are created for optimal performance

### Dependencies
- [ ] All dependencies are specified in package.json
- [ ] npm audit shows no critical vulnerabilities
- [ ] Dev dependencies are separated from production dependencies
- [ ] Lock file (package-lock.json) is committed

### Testing
- [ ] All API endpoints are tested with Postman
- [ ] Error cases are tested
- [ ] Authentication and authorization are tested
- [ ] Filtering, searching, and pagination are tested
- [ ] Edge cases are handled

### Documentation
- [ ] README.md is comprehensive and up-to-date
- [ ] API endpoints are documented
- [ ] Setup instructions are clear
- [ ] Postman collection is exported and included
- [ ] Deployment guide is documented

### Security
- [ ] JWT secret is secure and strong (32+ characters)
- [ ] CORS origin is set correctly
- [ ] Rate limiting is configured
- [ ] Helmet middleware is enabled
- [ ] Password hashing is using bcryptjs
- [ ] Sensitive data is not logged

## Deployment Steps

### Option 1: Deploy to Render

#### Step 1: Prepare Repository
```bash
# Make sure everything is committed
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### Step 2: Create Render Account
1. Go to [Render.com](https://render.com)
2. Sign up with GitHub
3. Connect your GitHub repository

#### Step 3: Create Web Service
1. Click "New +" → "Web Service"
2. Select your repository
3. Configure:
   - **Name**: feedback-tracker-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

#### Step 4: Add Environment Variables
In Render Dashboard:
1. Settings → Environment
2. Add variables:
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/feedback-tracker
JWT_SECRET=your_secure_key_here
JWT_EXPIRY=7d
CORS_ORIGIN=https://your-frontend-domain.com
```

#### Step 5: Deploy
1. Click "Create Web Service"
2. Wait for build and deployment
3. Your API will be at `https://your-service.onrender.com`

### Option 2: Deploy to Heroku

#### Step 1: Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

#### Step 2: Create Heroku App
```bash
heroku create feedback-tracker-api
```

#### Step 3: Set Environment Variables
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secure_key_here
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_EXPIRY=7d
heroku config:set CORS_ORIGIN=https://your-frontend.com
```

#### Step 4: Deploy
```bash
git push heroku main
```

#### Step 5: View Logs
```bash
heroku logs --tail
```

### Option 3: Deploy to AWS

#### Using EC2
1. Launch EC2 instance (Ubuntu 20.04)
2. SSH into instance
3. Install Node.js and npm
4. Clone repository
5. Install dependencies: `npm install`
6. Configure environment variables
7. Start with PM2: `pm2 start server.js`

#### Using Elastic Beanstalk
```bash
# Install EB CLI
pip install awsebcli

# Initialize
eb init -p node.js-16 feedback-tracker-api

# Create environment
eb create feedback-tracker-api-env

# Set environment variables
eb setenv NODE_ENV=production JWT_SECRET=xxx MONGODB_URI=xxx

# Deploy
eb deploy
```

### Option 4: Deploy to DigitalOcean

1. Create Droplet (Node.js one-click app)
2. SSH into droplet
3. Clone repository
4. Install dependencies
5. Configure nginx as reverse proxy
6. Setup SSL with Let's Encrypt
7. Use PM2 for process management

## Post-Deployment

### Verification
- [ ] Server is running and responding to requests
- [ ] Health check endpoint returns 200
- [ ] Database connection is working
- [ ] Authentication endpoints work
- [ ] Feedback endpoints work
- [ ] CORS is working correctly

### Monitoring
- [ ] Setup error logging/monitoring (e.g., Sentry)
- [ ] Setup performance monitoring
- [ ] Configure alerts for errors
- [ ] Monitor database performance
- [ ] Check server logs regularly

### Maintenance
- [ ] Setup automated backups
- [ ] Plan for scaling if needed
- [ ] Update dependencies regularly
- [ ] Monitor security vulnerabilities
- [ ] Keep logs for audit trail

## Common Issues & Solutions

### Issue: Database Connection Failed
**Solution:**
- Check MongoDB URI is correct
- Verify IP whitelist in MongoDB Atlas
- Ensure environment variables are set correctly
- Check network connectivity

### Issue: CORS Errors
**Solution:**
- Verify CORS_ORIGIN in environment variables
- Check frontend URL matches CORS_ORIGIN
- Test with Postman (no CORS restrictions)

### Issue: JWT Token Errors
**Solution:**
- Verify JWT_SECRET is consistent
- Check token expiry settings
- Ensure Authorization header format is correct
- Verify token is being sent in request

### Issue: High Memory Usage
**Solution:**
- Check for memory leaks in code
- Implement pagination (already done)
- Consider database query optimization
- Monitor with cloud provider tools

### Issue: Slow Response Times
**Solution:**
- Check database indexes
- Verify pagination is being used
- Add caching if applicable
- Monitor network latency
- Check server resources (CPU, RAM)

## Rollback Procedure

### For Render
1. Go to Service Settings
2. Find previous deployment
3. Click "Redeploy" on earlier version

### For Heroku
```bash
heroku releases
heroku rollback v<number>
```

### For Git-based Deployments
```bash
git revert <commit-hash>
git push origin main
```

## Security Checklist for Production

- [ ] HTTPS is enforced
- [ ] JWT secret is strong and unique
- [ ] Password hashing uses bcryptjs (10+ rounds)
- [ ] Rate limiting is enabled
- [ ] CORS is properly configured
- [ ] Helmet headers are set
- [ ] No debug info in error messages
- [ ] Logs don't contain sensitive data
- [ ] Database has authentication
- [ ] Regular security updates installed
- [ ] Firewall rules configured
- [ ] Database backups are tested

## Monitoring & Alerts

### What to Monitor
1. **Uptime**: Server availability
2. **Response Time**: API latency
3. **Error Rate**: Failed requests
4. **Database Performance**: Query times
5. **Resource Usage**: CPU, Memory, Disk
6. **Security**: Failed auth attempts

### Recommended Tools
- **Error Tracking**: Sentry, LogRocket
- **Monitoring**: New Relic, Datadog
- **Uptime**: Uptime Robot, Pingdom
- **Logs**: CloudWatch (AWS), Stackdriver (GCP)

## Performance Optimization

### Database
- Ensure indexes are created
- Monitor slow queries
- Consider caching frequently accessed data

### API
- Implement pagination (already done)
- Use compression middleware
- Cache responses when applicable

### Infrastructure
- Use CDN for static assets
- Enable gzip compression
- Configure proper timeouts

## Future Improvements

- [ ] Add API rate limiting per user
- [ ] Implement caching layer (Redis)
- [ ] Add request/response logging
- [ ] Setup CI/CD pipeline
- [ ] Add automated testing
- [ ] Implement search with Elasticsearch
- [ ] Add file upload functionality
- [ ] Setup email notifications
- [ ] Add admin dashboard
- [ ] Implement analytics

---

**Happy Deploying! 🚀**
