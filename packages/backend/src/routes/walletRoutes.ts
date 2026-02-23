import express from 'express';
import { getWalletData, addMoney, getTransactions, addPaymentMethod, removePaymentMethod, setDefaultPaymentMethod, withdraw } from '../controllers/walletController';

const router = express.Router();

import { protect } from '../middleware/authMiddleware';

// All wallet routes are protected
router.use(protect);

// Wallet data & transactions
router.get('/data', getWalletData);
router.get('/user/:userId', getWalletData); // Maintain compatibility
router.get('/transactions', getTransactions);
router.get('/transactions/:userId', getTransactions); // Maintain compatibility

// Core operations
router.post('/add-money', addMoney);
router.post('/withdraw', withdraw);

// Payment methods
router.post('/payment-methods', addPaymentMethod);
router.delete('/payment-methods/:methodId', removePaymentMethod);
router.put('/payment-methods/:methodId/default', setDefaultPaymentMethod);

export default router;
