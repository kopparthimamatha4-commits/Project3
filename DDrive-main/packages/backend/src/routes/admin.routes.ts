import { Router } from 'express';
import * as adminController from '../controllers/adminController';
import { authenticateToken, requireAdmin } from '../middleware/authMiddleware';

const router = Router();

// Protect all admin routes
router.use(authenticateToken, requireAdmin);

router.get('/dashboard/stats', adminController.getDashboardStats);
router.get('/users', adminController.listUsers);
router.get('/users/:id', adminController.getUserDetails);
router.patch('/users/:id/verify', adminController.verifyUser);
router.delete('/users/:id', adminController.deleteUser);

export default router;
