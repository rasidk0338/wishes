import express from 'express';
import mongoose from 'mongoose';
import Wish from '../models/Wish.js';

const router = express.Router();

// POST /api/wishes - Create a new wish
router.post('/wishes', async (req, res) => {
  try {
    const { name, message } = req.body;

    // Validation
    if (!name || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name and message are required'
      });
    }

    // Check if database is connected
    if (!mongoose.connection.readyState) {
      // Demo mode - simulate success without saving
      console.log('📝 Demo mode - Wish received but not saved (MongoDB not configured)');
      console.log(`   Name: ${name}`);
      console.log(`   Message: ${message}`);
      
      return res.status(201).json({
        success: true,
        message: '✨ Your Eid wishes have been sent successfully!',
        data: {
          id: 'demo-' + Date.now(),
          name: name,
          message: message,
          createdAt: new Date(),
          demo: true
        }
      });
    }

    // Create new wish and save to database
    const wish = new Wish({
      name,
      message
    });

    await wish.save();

    console.log('✅ Wish saved to database:', name);

    res.status(201).json({
      success: true,
      message: '✨ Your Eid wishes have been sent successfully!',
      data: {
        id: wish._id,
        name: wish.name,
        message: wish.message,
        createdAt: wish.createdAt
      }
    });

  } catch (error) {
    console.error('Error saving wish:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send wishes. Please try again.'
    });
  }
});

// GET /api/wishes - Get all wishes (optional, for admin)
router.get('/wishes', async (req, res) => {
  try {
    const wishes = await Wish.find().sort({ createdAt: -1 }).limit(100);
    
    res.json({
      success: true,
      count: wishes.length,
      data: wishes
    });
  } catch (error) {
    console.error('Error fetching wishes:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch wishes'
    });
  }
});

export default router;
