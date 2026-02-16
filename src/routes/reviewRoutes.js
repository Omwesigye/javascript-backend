import express from 'express';
import { createReview } from '../controllers/reviewcontroller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, createReview); // create a review

export default router;
