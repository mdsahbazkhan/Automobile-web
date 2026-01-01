# AutoCare Ranchi - Deployment Guide

## 🚀 Quick Deployment Steps

### 1. Backend Deployment (Railway)

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy Backend**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login to Railway
   railway login
   
   # Navigate to backend folder
   cd backend
   
   # Initialize Railway project
   railway init
   
   # Deploy
   railway up
   ```

3. **Set Environment Variables**
   - Go to Railway dashboard
   - Select your project
   - Go to Variables tab
   - Add:
     ```
     MONGODB_URI=your_mongodb_connection_string
     PORT=5000
     ```

4. **Get Backend URL**
   - Copy the generated Railway URL (e.g., `https://your-app.railway.app`)

### 2. Frontend Deployment (Vercel)

1. **Update API URL**
   ```bash
   cd frontend/src/services
   ```
   
   Edit `api.ts`:
   ```typescript
   const API_BASE_URL = 'https://your-railway-app.railway.app/api';
   ```

2. **Deploy to Vercel**
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Navigate to frontend folder
   cd frontend
   
   # Deploy
   vercel
   
   # Follow prompts:
   # - Set up and deploy? Y
   # - Which scope? (select your account)
   # - Link to existing project? N
   # - Project name: autocare-ranchi
   # - Directory: ./
   # - Override settings? N
   ```

3. **Production Deployment**
   ```bash
   vercel --prod
   ```

## 🔧 Alternative Deployment Options

### Backend Alternatives

#### Heroku
```bash
# Install Heroku CLI
# Create Procfile in backend folder
echo "web: node server.js" > backend/Procfile

cd backend
heroku create autocare-backend
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a autocare-backend
git push heroku main
```

#### Render
1. Connect GitHub repo
2. Select backend folder
3. Build command: `npm install`
4. Start command: `node server.js`

### Frontend Alternatives

#### Netlify
```bash
cd frontend
npm run build
# Drag and drop dist/ folder to netlify.com
```

#### GitHub Pages
```bash
cd frontend
npm install --save-dev gh-pages
# Add to package.json scripts:
# "deploy": "gh-pages -d dist"
npm run build
npm run deploy
```

## 📋 Pre-Deployment Checklist

### Backend
- [ ] MongoDB connection string ready
- [ ] Environment variables configured
- [ ] CORS settings updated for production
- [ ] Port configuration (process.env.PORT)

### Frontend
- [ ] API base URL updated to production backend
- [ ] Build command works (`npm run build`)
- [ ] All environment variables set
- [ ] Cloudinary keys configured

## 🔐 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/autocare
PORT=5000
OUTSCRAPER_API_KEY=your_key_here
```

### Frontend (if needed)
```
VITE_API_URL=https://your-backend-url.com/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

## 🌐 Custom Domain Setup

### Vercel Custom Domain
1. Go to Vercel dashboard
2. Select project → Settings → Domains
3. Add your domain
4. Update DNS records as instructed

### Railway Custom Domain
1. Go to Railway dashboard
2. Select project → Settings → Domains
3. Add custom domain
4. Update DNS records

## 🔄 Continuous Deployment

### Auto-deploy on Git Push
Both Vercel and Railway support auto-deployment:

1. **Connect GitHub repo**
2. **Set branch** (main/master)
3. **Auto-deploy enabled**

Every push to main branch will trigger deployment.

## 🐛 Troubleshooting

### Common Issues

1. **CORS Error**
   ```javascript
   // backend/server.js
   app.use(cors({
     origin: ['https://your-frontend-domain.com', 'http://localhost:3000']
   }));
   ```

2. **API URL Not Found**
   - Check frontend API_BASE_URL
   - Ensure backend is running
   - Check network tab in browser

3. **Build Fails**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

## 📱 Testing Deployment

1. **Backend Test**
   ```bash
   curl https://your-backend-url.com/api/services
   ```

2. **Frontend Test**
   - Visit deployed URL
   - Check all pages load
   - Test admin panel
   - Verify API calls work

## 🎯 Production Optimization

### Backend
- Enable compression
- Add rate limiting
- Set up monitoring
- Configure logging

### Frontend
- Enable gzip compression
- Optimize images
- Add service worker
- Set up analytics

Your AutoCare Ranchi website will be live and ready for customers! 🚗✨