import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import wishesRouter from './routes/wishes.js';

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database (optional - will work without MongoDB for demo)
if (process.env.MONGODB_URI && !process.env.MONGODB_URI.includes('username:password')) {
  connectDB();
} else {
  console.log('⚠️  MongoDB not configured - Running in demo mode');
  console.log('📝 To enable database, update MONGODB_URI in .env file');
}

// Routes
app.use('/api', wishesRouter);

// Health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🌙 Eid Mubarak API is running'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌟 Environment: ${process.env.NODE_ENV || 'development'}`);
});
