"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const couponController_1 = require("../controllers/couponController");
const router = express_1.default.Router();
// Coupon queries
router.get('/', couponController_1.getAllCoupons);
router.get('/applicable', couponController_1.getApplicableCoupons);
router.get('/:couponId', couponController_1.getCoupon);
// Coupon actions
router.post('/validate', couponController_1.validateCoupon);
router.post('/apply', couponController_1.applyCoupon);
exports.default = router;
