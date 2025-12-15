"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const walletController_1 = require("../controllers/walletController");
const router = express_1.default.Router();
// Wallet routes
router.get('/user/:userId', walletController_1.getWalletData);
router.post('/add-money', walletController_1.addMoney);
router.get('/transactions/:userId', walletController_1.getTransactions);
// Payment methods
router.post('/payment-methods', walletController_1.addPaymentMethod);
router.delete('/payment-methods/:methodId', walletController_1.removePaymentMethod);
router.put('/payment-methods/:methodId/default', walletController_1.setDefaultPaymentMethod);
exports.default = router;
