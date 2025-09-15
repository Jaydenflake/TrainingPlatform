import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Placeholder routes - will be implemented later
router.get('/', authenticate, authorize('ADMIN'), (req, res) => {
  res.json({ message: 'Users routes not yet implemented' });
});

export { router as userRoutes };