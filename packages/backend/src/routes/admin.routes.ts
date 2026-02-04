import { Router } from 'express';
import * as adminController from '../controllers/adminController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = Router();

// Protect all admin routes
router.use(protect, authorize('admin'));

router.get('/dashboard/stats', adminController.getDashboardStats);
router.get('/users', adminController.listUsers);
router.get('/users/:id', adminController.getUserDetails);
router.patch('/users/:id/verify', adminController.verifyUser);
router.delete('/users/:id', adminController.deleteUser);

export default router;
