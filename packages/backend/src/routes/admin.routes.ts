import { Router } from 'express';
import * as adminController from '../controllers/admin.controller';
import { protect, authorize } from '../middleware/authMiddleware';

const router = Router();

// Protect all admin routes - require admin role
router.use(protect, authorize('admin'));

/**
 * ============================================
 * DASHBOARD & ANALYTICS
 * ============================================
 */

/**
 * @route   GET /api/admin/dashboard/stats
 * @desc    Get dashboard statistics
 * @access  Private (Admin)
 */
router.get('/dashboard/stats', adminController.getDashboardStats);

/**
 * ============================================
 * USER MANAGEMENT
 * ============================================
 */

/**
 * @route   GET /api/admin/users
 * @desc    Get all users with pagination and filters
 * @access  Private (Admin)
 * @query   role, status, search, page, limit
 */
router.get('/users', adminController.getAllUsers);

/**
 * @route   GET /api/admin/users/:id
 * @desc    Get user by ID with profile
 * @access  Private (Admin)
 */
router.get('/users/:id', adminController.getUserById);

/**
 * @route   PATCH /api/admin/users/:id
 * @desc    Update user details
 * @access  Private (Admin)
 */
router.patch('/users/:id', adminController.updateUser);

/**
 * @route   DELETE /api/admin/users/:id
 * @desc    Delete user and associated data
 * @access  Private (Admin)
 */
router.delete('/users/:id', adminController.deleteUser);

/**
 * @route   POST /api/admin/users/:id/block
 * @desc    Block a user
 * @access  Private (Admin)
 */
router.post('/users/:id/block', adminController.blockUser);

/**
 * @route   POST /api/admin/users/:id/unblock
 * @desc    Unblock a user
 * @access  Private (Admin)
 */
router.post('/users/:id/unblock', adminController.unblockUser);

/**
 * ============================================
 * BOOKING MANAGEMENT
 * ============================================
 */

/**
 * @route   GET /api/admin/bookings
 * @desc    Get all bookings with pagination and filters
 * @access  Private (Admin)
 * @query   status, search, page, limit
 */
router.get('/bookings', adminController.getAllBookings);

/**
 * @route   GET /api/admin/bookings/:id
 * @desc    Get booking by ID
 * @access  Private (Admin)
 */
router.get('/bookings/:id', adminController.getBookingById);

/**
 * @route   PATCH /api/admin/bookings/:id
 * @desc    Update booking details
 * @access  Private (Admin)
 */
router.patch('/bookings/:id', adminController.updateBooking);

/**
 * @route   DELETE /api/admin/bookings/:id
 * @desc    Delete booking
 * @access  Private (Admin)
 */
router.delete('/bookings/:id', adminController.deleteBooking);

/**
 * ============================================
 * VEHICLE MANAGEMENT
 * ============================================
 */

/**
 * @route   GET /api/admin/vehicles
 * @desc    Get all vehicles with pagination and filters
 * @access  Private (Admin)
 * @query   category, verified, page, limit
 */
router.get('/vehicles', adminController.getAllVehicles);

/**
 * @route   POST /api/admin/vehicles/:id/verify
 * @desc    Verify a vehicle
 * @access  Private (Admin)
 */
router.post('/vehicles/:id/verify', adminController.verifyVehicle);

/**
 * ============================================
 * DOCUMENT MANAGEMENT
 * ============================================
 */

/**
 * @route   GET /api/admin/documents
 * @desc    Get all documents with pagination and filters
 * @access  Private (Admin)
 * @query   status, type, page, limit
 */
router.get('/documents', adminController.getAllDocuments);

/**
 * @route   POST /api/admin/documents/:id/verify
 * @desc    Verify a document
 * @access  Private (Admin)
 */
router.post('/documents/:id/verify', adminController.verifyDocument);

/**
 * @route   POST /api/admin/documents/:id/reject
 * @desc    Reject a document
 * @access  Private (Admin)
 */
router.post('/documents/:id/reject', adminController.rejectDocument);

/**
 * ============================================
 * TRANSACTION MANAGEMENT
 * ============================================
 */

/**
 * @route   GET /api/admin/transactions
 * @desc    Get all transactions with pagination and filters
 * @access  Private (Admin)
 * @query   type, status, page, limit
 */
router.get('/transactions', adminController.getAllTransactions);

/**
 * ============================================
 * NOTIFICATION MANAGEMENT
 * ============================================
 */

/**
 * @route   POST /api/admin/notifications/send
 * @desc    Send notification to specific users
 * @access  Private (Admin)
 * @body    userIds[], title, message, type
 */
router.post('/notifications/send', adminController.sendNotification);

/**
 * ============================================
 * PROMO MANAGEMENT
 * ============================================
 */

/**
 * @route   GET /api/admin/promos
 * @desc    Get all promos
 */
router.get('/promos', adminController.getAllPromos);

/**
 * @route   POST /api/admin/promos
 * @desc    Create a new promo
 */
router.post('/promos', adminController.createPromo);

/**
 * @route   PATCH /api/admin/promos/:id
 * @desc    Update promo details
 */
router.patch('/promos/:id', adminController.updatePromo);

/**
 * @route   DELETE /api/admin/promos/:id
 * @desc    Delete a promo
 */
router.delete('/promos/:id', adminController.deletePromo);

export default router;
