import express from 'express';
import { getMe, updateMe } from '../controllers/userController.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = express.Router();

router.use(requireAuth);

router.get('/me', getMe);
router.put('/me', updateMe);

export default router;

