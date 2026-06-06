import express from 'express';
import { getAnalyticsData, createAnalyticsData } from '../controllers/analyticsController.js';

const router = express.Router();

router.route('/')
  .get(getAnalyticsData)
  .post(createAnalyticsData);

export default router;
