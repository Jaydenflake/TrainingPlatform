import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Placeholder routes - will be implemented later
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Assignments routes not yet implemented' });
});

export { router as assignmentRoutes };