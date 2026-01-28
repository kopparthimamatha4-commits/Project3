import { Router } from 'express';
import { signup, login, sendOtp, verifyOtp, resetPassword } from '../controllers/authController';
import * as authController from '../controllers/authController'; // Alternatively just import *

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/send-otp', authController.sendOtp);
router.post('/verify-otp', authController.verifyOtp);
router.post('/reset-password', authController.resetPassword);

export default router;
