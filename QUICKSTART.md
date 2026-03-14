# 🚀 Quick Start Guide - Eid Mubarak Landing Page

## ⚡ Fast Setup (5 minutes)

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend  
cd ../frontend
npm install
```

### Step 2: Configure MongoDB (IMPORTANT!)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a FREE account
3. Create a FREE cluster (M0)
4. Click "Connect" → "Drivers"
5. Copy your connection string
6. Edit `backend/.env`:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/eid-mubarak?retryWrites=true&w=majority
```

Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your actual credentials.

### Step 3: Run the App

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Running on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Running on http://localhost:5173 or 5174

### Step 4: View Your Website

Open your browser to the URL shown in the frontend terminal (usually http://localhost:5173)

---

## 🎯 What You'll See

1. **Cinematic Hero Section**
   - 3D glowing crescent moon rotating slowly
   - Twinkling stars in the background
   - Golden "Eid Mubarak" text
   - Beautiful message
   - "Send Eid Wishes" button

2. **Click the Button**
   - Glassmorphism modal popup appears
   - Enter your name and message
   - Click "Send Wishes"

3. **Success!**
   - Wish saved to MongoDB
   - Sparkle notification appears
   - Modal closes automatically

---

## 🔧 Troubleshooting

### Backend won't start
```
Error: querySrv ENOTFOUND _mongodb._tcp.cluster.mongodb.net
```
**Solution:** Update your MongoDB Atlas connection string in `backend/.env`

### Frontend shows blank page
**Solution:** 
1. Check browser console (F12)
2. Make sure backend is running
3. Refresh the page

### Port already in use
```
Port 5173 is in use, trying another one...
```
**Solution:** This is fine! Vite will automatically use another port (5174, 5175, etc.)

---

## 📱 Test on Mobile

To view on your phone:

1. Find your computer's IP address:
   - Windows: `ipconfig` in terminal
   - Look for IPv4 Address (e.g., 192.168.1.100)

2. Access from phone browser:
   ```
   http://YOUR_IP_ADDRESS:5173
   ```

---

## 🛑 To Stop

Press `Ctrl + C` in both terminals to stop the servers.

---

## 📝 Default Credentials (Example)

If you need an example MongoDB URI format:

```env
MONGODB_URI=mongodb+srv://myuser:MyPassword123@cluster0.abc123.mongodb.net/eid-mubarak?retryWrites=true&w=majority
```

**Important:** 
- No spaces in password
- Special characters must be URL-encoded
- Database name is `eid-mubarak`

---

## ✨ Enjoy!

You now have a stunning, premium Eid Mubarak landing page! 🌙✨
