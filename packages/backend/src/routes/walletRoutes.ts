import express from 'express';
import { getWalletData, addMoney, getTransactions, addPaymentMethod, removePaymentMethod, setDefaultPaymentMethod } from '../controllers/walletController';

const router = express.Router();

// Wallet routes
router.get('/user/:userId', getWalletData);
router.post('/add-money', addMoney);
router.get('/transactions/:userId', getTransactions);

// Payment methods
router.post('/payment-methods', addPaymentMethod);
router.delete('/payment-methods/:methodId', removePaymentMethod);
router.put('/payment-methods/:methodId/default', setDefaultPaymentMethod);

export default router;
