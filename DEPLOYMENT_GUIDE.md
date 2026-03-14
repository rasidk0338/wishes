# 🚀 DEPLOYMENT GUIDE - Render & GitHub

## 📋 Prerequisites

- GitHub account
- Render account (free tier available)
- MongoDB Atlas account (optional, for database)

---

## 🎯 Step-by-Step Deployment

### **Step 1: Prepare Your Code**

#### Update API URL for Production

Edit `frontend/src/components/WishesModal.jsx`:

```javascript
// Line 20 - Change to your Render backend URL after deployment
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Then use:
const response = await axios.post(`${API_URL}/api/wishes`, formData);
```

Create `frontend/.env.production`:
```env
VITE_API_URL=https://your-backend-name.onrender.com
```

---

### **Step 2: Initialize Git Repository**

Open terminal in your project root:

```bash
cd "c:\Users\dell\Desktop\New folder\Ramadan2.0"
git init
git add .
git commit -m "Initial commit - Eid Mubarak Landing Page"
```

---

### **Step 3: Create GitHub Repository**

1. Go to https://github.com/new
2. Repository name: `eid-mubarak-landing-page` (or your choice)
3. Description: "Premium Eid Mubarak Landing Page with MERN Stack"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

---

### **Step 4: Push to GitHub**

Copy the commands from GitHub and run them:

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/eid-mubarak-landing-page.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Done!** Your code is now on GitHub! 🎉

---

### **Step 5: Deploy Backend to Render**

#### Option A: Using render.yaml (Recommended)

1. Go to https://dashboard.render.com
2. Click "New +" → "Blueprint"
3. Connect your GitHub account
4. Select your repository: `eid-mubarak-landing-page`
5. Render will auto-detect `render.yaml`
6. Click "Apply"
7. **Add MongoDB URI**:
   - Go to Environment tab
   - Add variable: `MONGODB_URI`
   - Value: Your MongoDB Atlas connection string
   - Click "Save Changes"
8. Wait for deployment (~3-5 minutes)

#### Option B: Manual Backend Setup

1. Go to https://dashboard.render.com
2. Click "New +" → "Web Service"
3. Connect repository: `eid-mubarak-landing-page`
4. Configure:
   - **Name**: `eid-mubarak-backend`
   - **Region**: Oregon (or closest to you)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
5. Click "Advanced" and add environment variables:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/eid-mubarak
   PORT=5000
   ```
6. Click "Create Web Service"
7. Wait for deployment (~3-5 minutes)

**Note your backend URL!** It will be like:
```
https://eid-mubarak-backend.onrender.com
```

---

### **Step 6: Update Frontend API URL**

Update `frontend/src/components/WishesModal.jsx` line 20:

```javascript
// Replace localhost with your Render backend URL
const response = await axios.post('https://YOUR-BACKEND-NAME.onrender.com/api/wishes', formData);
```

Or better, use environment variable:

```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const response = await axios.post(`${API_URL}/api/wishes', formData);
```

Then create `frontend/.env.production`:
```env
VITE_API_URL=https://YOUR-BACKEND-NAME.onrender.com
```

---

### **Step 7: Deploy Frontend to Render**

#### Option A: Already in render.yaml

If you used Blueprint, frontend is already deploying! Skip to Step 8.

#### Option B: Manual Frontend Setup

1. Go to https://dashboard.render.com
2. Click "New +" → "Static Site"
3. Connect repository: `eid-mubarak-landing-page`
4. Configure:
   - **Name**: `eid-mubarak-frontend`
   - **Branch**: `main`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
5. Click "Create Static Site"
6. Wait for deployment (~2-3 minutes)

Your frontend URL will be:
```
https://eid-mubarak-frontend.onrender.com
```

---

### **Step 8: Test Your Deployment**

1. **Visit your frontend URL**: 
   ```
   https://eid-mubarak-frontend.onrender.com
   ```

2. **Test the form**:
   - Click "Send Eid Wishes"
   - Fill out the form
   - Submit
   - You should see success message!

3. **Check backend logs**:
   - Go to Render Dashboard
   - Click on backend service
   - View Logs tab
   - You should see: `📝 Demo mode - Wish received...`

---

## 🔧 MongoDB Atlas Setup (Optional)

If you want to save wishes permanently:

### Step 1: Create Free Cluster

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create free account
3. Create FREE cluster (M0 tier)
4. Choose cloud provider and region

### Step 2: Configure Access

1. **Database Access**:
   - Click "Database Access" in left sidebar
   - Click "Add New Database User"
   - Create username and password
   - Set role: "Read and write to any database"
   - Click "Add User"

2. **Network Access**:
   - Click "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

### Step 3: Get Connection String

1. Click "Clusters" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

5. Replace `<username>` and `<password>` with your credentials
6. Add database name: `/eid-mubarak`

Final string:
```
mongodb+srv://myuser:MyPassword123@cluster0.abc123.mongodb.net/eid-mubarak?retryWrites=true&w=majority
```

### Step 4: Add to Render

1. Go to Render Dashboard
2. Click on backend service
3. Go to Environment tab
4. Add variable: `MONGODB_URI`
5. Paste your connection string
6. Click "Save Changes"
7. Service will automatically redeploy

---

## 🐛 Troubleshooting

### Backend Not Starting

**Error**: "Cannot find module"
```bash
# Solution: Make sure package.json is in backend/ directory
# Check that all dependencies are listed
```

**Error**: "Port already in use"
```javascript
// server.js should use: 
const PORT = process.env.PORT || 5000;
```

### Frontend Build Fails

**Error**: "Build failed with 1 error"
```bash
# Solution: Check for syntax errors
npm run build
# Fix any errors shown
```

### API Requests Failing

**CORS Error**:
```javascript
// Make sure server.js has:
app.use(cors());
```

**404 Error**:
```javascript
// Check API URL in WishesModal.jsx
// Should be: https://YOUR-BACKEND.onrender.com/api/wishes
```

### Frontend Shows Blank Page

**Solution**:
1. Open browser console (F12)
2. Check for errors
3. Verify build completed successfully
4. Clear cache and reload

---

## 📊 Project Structure for Deployment

```
eid-mubarak-landing-page/
├── .gitignore              ✅ Added
├── README.md               ✅ Added
├── render.yaml             ✅ Added (Render config)
│
├── backend/
│   ├── package.json        ✅ Production ready
│   ├── server.js           ✅ Configured for Render
│   ├── .env                ⚠️ DO NOT COMMIT (add to .gitignore)
│   ├── config/
│   └── routes/
│
└── frontend/
    ├── package.json        ✅ Production ready
    ├── vite.config.js      ✅ Configured
    ├── .env.production     ⚠️ Add your backend URL here
    └── src/
```

---

## ✅ Production Checklist

Before deploying, ensure:

- [ ] All dependencies listed in package.json
- [ ] `.env` files added to `.gitignore`
- [ ] `render.yaml` configured correctly
- [ ] Backend health check path: `/`
- [ ] Frontend build command works locally
- [ ] API URLs updated for production
- [ ] MongoDB URI added to Render (if using)
- [ ] No console.log statements with sensitive data
- [ ] CORS enabled in backend
- [ ] Node engine version specified (>=16.0.0)

---

## 🎉 Success Indicators

### Backend Deployed Successfully:
- ✅ Green checkmark in Render dashboard
- ✅ Health check passing
- ✅ Logs show: "Server running on port 5000"
- ✅ Can access: `https://YOUR-BACKEND.onrender.com/`

### Frontend Deployed Successfully:
- ✅ Green checkmark in Render dashboard
- ✅ Site loads without errors
- ✅ All animations working
- ✅ Form submission works
- ✅ Success toast appears

---

## 💡 Pro Tips

### 1. Auto-Deploy
Both services are set to auto-deploy when you push to GitHub:
```bash
git add .
git commit -m "Fix something"
git push origin main
# Render automatically rebuilds and deploys!
```

### 2. Environment Variables
Never commit `.env` files! Use Render's environment variables UI instead.

### 3. Custom Domain (Optional)
Render offers free custom domains:
- Go to Settings → Custom Domain
- Follow DNS configuration instructions

### 4. Monitor Logs
Check Render logs regularly for errors:
- Backend: Logs tab shows API requests
- Frontend: Deploys tab shows build logs

### 5. Performance
- Backend may sleep on free tier (wakes up in ~30s)
- Frontend is always active (instant)
- Consider upgrading for production use

---

## 🌟 Final Result

After deployment, you'll have:

**Frontend**: `https://eid-mubarak-frontend.onrender.com`
- Beautiful animated Eid night sky
- 300 twinkling stars
- Shooting stars
- Floating lanterns
- Golden particles
- Interactive parallax
- Working wish form

**Backend**: `https://eid-mubarak-backend.onrender.com`
- RESTful API
- MongoDB integration (optional)
- Demo mode available
- CORS enabled
- Health check endpoint

---

## 📞 Support

If you encounter issues:

1. Check Render logs for errors
2. Verify all environment variables
3. Test backend API directly
4. Check browser console for frontend errors
5. Review this guide step-by-step

---

**Happy Deploying!** 🚀🌙✨

Your premium Eid Mubarak landing page will be live on the internet!
