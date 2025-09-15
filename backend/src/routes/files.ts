import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Placeholder routes - will be implemented later
router.post('/upload', authenticate, (req, res) => {
  res.json({ message: 'File upload routes not yet implemented' });
});

export { router as fileRoutes };