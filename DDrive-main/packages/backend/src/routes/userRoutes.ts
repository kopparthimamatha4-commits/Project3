import { Router } from 'express';
import {
    getUserProfile,
    updateUserProfile,
    addSavedPlace,
    removeSavedPlace,
    addPaymentMethod,
    removePaymentMethod,
    addMoneyToWallet
} from '../controllers/userController';

const router = Router();

// Profile
router.get('/:userId/profile', getUserProfile);
router.put('/:userId/profile', updateUserProfile);

// Saved Places
router.post('/:userId/saved-places', addSavedPlace);
router.delete('/:userId/saved-places/:placeId', removeSavedPlace);

// Payment Methods
router.post('/:userId/payment-methods', addPaymentMethod);
router.delete('/:userId/payment-methods/:methodId', removePaymentMethod);

// Wallet
router.post('/:userId/wallet/add', addMoneyToWallet);

export default router;
