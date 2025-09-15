import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Placeholder routes - will be implemented later
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Courses routes not yet implemented' });
});

export { router as courseRoutes };