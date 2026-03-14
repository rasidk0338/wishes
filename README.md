# 🌙 Eid Mubarak - Premium Landing Page

A cinematic, ultra-premium Eid Mubarak landing page built with the MERN stack (MongoDB, Express.js, React, Node.js). Features beautiful animations, luxury UI, and a peaceful Eid night scene.

![Eid Mubarak](https://img.shields.io/badge/Eid-Mubarak-gold?style=for-the-badge)
![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![Three.js](https://img.shields.io/badge/3D-Three.js-black?style=for-the-badge)

## ✨ Features

- **Cinematic Hero Section**: Stunning animated background with 300+ twinkling stars
- **Shooting Stars**: Occasional shooting stars streak across the sky
- **Floating Lanterns**: 12 softly glowing lanterns float upward
- **Golden Particles**: 40 magical glowing particles drift around
- **Parallax Effect**: Interactive mouse movement creates depth
- **Premium Dark Theme**: Luxury gold accents with glassmorphism effects
- **Interactive Wishes Form**: Beautiful modal popup with smooth animations
- **MongoDB Integration**: Save and store wishes in the cloud (optional)
- **Responsive Design**: Perfect on mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion throughout for premium feel (60 FPS)
- **Success Notifications**: Elegant toast notifications with sparkle effects

## 🎨 Design Highlights

- Deep night sky gradient with multi-layer stars
- Shooting stars every 5-15 seconds
- Floating orange lanterns creating festival atmosphere
- Golden glow particles everywhere
- Mouse parallax for 3D depth effect
- Enhanced moon icons with breathing glow
- Apple/Stripe-style luxury UI
- Glassmorphism cards and modals

## 📁 Project Structure

```
Ramadan2.0/
├── backend/
│   ├── config/
│   │   └── database.js       # MongoDB connection
│   ├── models/
│   │   └── Wish.js           # Wish schema
│   ├── routes/
│   │   └── wishes.js         # API routes
│   ├── .env                  # Environment variables
│   ├── server.js             # Express server
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Hero.jsx      # Main hero section
    │   │   ├── WishesModal.jsx
    │   │   ├── SuccessToast.jsx
    │   │   └── Footer.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (optional, for production)

### Installation

#### 1. Backend Setup

```bash
cd backend
npm install
```

**Configure MongoDB (Optional):**

Create `backend/.env`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/eid-mubarak?retryWrites=true&w=majority
PORT=5000
NODE_ENV=production
```

**Start Backend Server:**
```bash
npm run dev
```

Server runs on: `http://localhost:5000`

#### 2. Frontend Setup

```bash
cd frontend
npm install
```

**Start Frontend:**
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 🎯 Usage

1. Open the website in your browser
2. Experience the magical Eid night scene with:
   - 300 twinkling stars at different depths
   - Shooting stars crossing the sky
   - 12 floating lanterns rising peacefully
   - 40 golden particles drifting magically
   - Interactive parallax effect (move your mouse!)
3. Click "Send Eid Wishes" button
4. Fill out the form with your name and message
5. Submit to save your wish (works in demo mode too!)
6. See the success notification with sparkle animation!

## 🛠️ Tech Stack

### Frontend
- **React 18** + **Vite** - Fast development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations (60 FPS)
- **Axios** - API calls

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing

## 🎨 Color Palette

```css
Gold: #d4af37, #f1d87c, #b8941f
Night: #0a0e1a, #1a1f3a, #2a3150
White Glow: rgba(255, 255, 255, 0.1)
Orange: #ff8c00 (lanterns)
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 API Endpoints

### POST /api/wishes
Create a new wish

**Request:**
```json
{
  "name": "John Doe",
  "message": "Eid Mubarak! Wishing you joy..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "✨ Your Eid wishes have been sent successfully!",
  "data": { ... }
}
```

### GET /api/wishes
Get all wishes (optional, for admin viewing)

## 🌟 Animation Features

### Multi-Layer Stars (300 total)
- Back layer: 150 dim, slow stars
- Mid layer: 100 medium stars
- Front layer: 50 bright, fast-twinkling stars
- Creates beautiful 3D depth effect

### Shooting Stars (8)
- Appear every 5-15 seconds
- Diagonal trajectory across sky
- Glowing golden-white trail
- Smooth fade in/out

### Floating Lanterns (12)
- Float upward from bottom to top
- Slow rise (15-25 seconds per cycle)
- Gentle side-to-side sway
- Soft orange glow

### Golden Particles (40)
- Drift up/down and side-to-side
- Radial gold gradient with blur
- Pulsing opacity
- Magical shimmer effect

### Parallax Mouse Effect
- Background follows cursor subtly
- ±15px smooth movement
- 0.2s cubic bezier transition
- RequestAnimationFrame optimized (60 FPS)

## 🚀 Deployment

### Deploy to Render

#### Backend:
1. Create new Web Service on Render
2. Connect your GitHub repository
3. Root Directory: `backend`
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add Environment Variable: `MONGODB_URI`

#### Frontend:
1. Create new Static Site on Render
2. Connect your GitHub repository
3. Root Directory: `frontend`
4. Build Command: `npm install && npm run build`
5. Publish Directory: `dist`
6. Update API URL in `WishesModal.jsx` to point to your backend URL

## 🐛 Troubleshooting

**Backend won't connect to MongoDB:**
- Verify your connection string in `.env`
- Check MongoDB Atlas network access settings
- Ensure IP address is whitelisted
- Works in demo mode without MongoDB

**Frontend not showing animations:**
- Check browser console for errors
- Ensure all dependencies are installed
- Try a different browser
- Clear cache and reload

**API requests failing:**
- Make sure backend is running on port 5000
- Check CORS settings in `server.js`
- Verify axios URL in `WishesModal.jsx`
- For production, update to your Render backend URL

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🙏 Credits

Created by @rasidkhan with ❤️ and blessings for the Eid community.

---

**Eid Mubarak!** 🌙✨

May your days be filled with peace, joy, and countless blessings.
