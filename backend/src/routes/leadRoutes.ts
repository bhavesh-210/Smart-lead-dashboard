import express from 'express';
import { createLead, getLeads, exportLeads } from '../controllers/leadController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/').post(protect, createLead).get(protect, getLeads);
router.get('/export', protect, exportLeads);

export default router;
