import express from 'express';
import { sendMessage, respondMessage, getConversation } from '../controllers/messagecontroller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// User sends message to admin
router.post('/', authMiddleware, sendMessage);

// Admin responds to user
router.post('/reply', authMiddleware, respondMessage);

// Get conversation between user and admin
router.get('/:other_id', authMiddleware, getConversation);

export default router;
