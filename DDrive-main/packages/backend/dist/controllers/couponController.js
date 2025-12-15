"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getApplicableCoupons = exports.applyCoupon = exports.validateCoupon = exports.getCoupon = exports.getAllCoupons = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const couponsStore = new jsonStore_1.JsonStore('coupons.json');
const getAllCoupons = async (req, res) => {
    try {
        const coupons = await couponsStore.read();
        const activeCoupons = coupons.filter((c) => c.isActive);
        res.json(activeCoupons);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch coupons' });
    }
};
exports.getAllCoupons = getAllCoupons;
const getCoupon = async (req, res) => {
    try {
        const { couponId } = req.params;
        const coupons = await couponsStore.read();
        const coupon = coupons.find((c) => c.id === couponId);
        if (!coupon) {
            return res.status(404).json({ error: 'Coupon not found' });
        }
        res.json(coupon);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch coupon' });
    }
};
exports.getCoupon = getCoupon;
const validateCoupon = async (req, res) => {
    try {
        const { code, amount, vehicleType } = req.body;
        const coupons = await couponsStore.read();
        const coupon = coupons.find((c) => c.code === code &&
            c.isActive &&
            new Date(c.validUntil) > new Date());
        if (!coupon) {
            return res.status(404).json({
                valid: false,
                error: 'Invalid or expired coupon code'
            });
        }
        // Check minimum amount
        if (amount < coupon.minAmount) {
            return res.status(400).json({
                valid: false,
                error: `Minimum amount ₹${coupon.minAmount} required`
            });
        }
        // Check vehicle type applicability
        if (!coupon.applicableOn.includes(vehicleType)) {
            return res.status(400).json({
                valid: false,
                error: `Coupon not applicable for ${vehicleType} rides`
            });
        }
        // Calculate discount
        let discount = 0;
        if (coupon.discountType === 'percentage') {
            discount = Math.min((amount * coupon.discount) / 100, coupon.maxDiscount);
        }
        else {
            discount = Math.min(coupon.discount, coupon.maxDiscount);
        }
        res.json({
            valid: true,
            coupon: {
                id: coupon.id,
                code: coupon.code,
                title: coupon.title,
                description: coupon.description,
                discount: Math.round(discount * 100) / 100,
                discountType: coupon.discountType
            }
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to validate coupon' });
    }
};
exports.validateCoupon = validateCoupon;
const applyCoupon = async (req, res) => {
    try {
        const { code, amount, vehicleType } = req.body;
        const coupons = await couponsStore.read();
        const coupon = coupons.find((c) => c.code === code &&
            c.isActive &&
            new Date(c.validUntil) > new Date());
        if (!coupon) {
            return res.status(404).json({ error: 'Invalid or expired coupon code' });
        }
        if (amount < coupon.minAmount) {
            return res.status(400).json({ error: `Minimum amount ₹${coupon.minAmount} required` });
        }
        if (!coupon.applicableOn.includes(vehicleType)) {
            return res.status(400).json({ error: `Coupon not applicable for ${vehicleType} rides` });
        }
        let discount = 0;
        if (coupon.discountType === 'percentage') {
            discount = Math.min((amount * coupon.discount) / 100, coupon.maxDiscount);
        }
        else {
            discount = Math.min(coupon.discount, coupon.maxDiscount);
        }
        const finalAmount = amount - discount;
        res.json({
            success: true,
            couponCode: coupon.code,
            discount: Math.round(discount * 100) / 100,
            finalAmount: Math.round(finalAmount * 100) / 100,
            message: `Coupon applied! You saved ₹${Math.round(discount * 100) / 100}`
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to apply coupon' });
    }
};
exports.applyCoupon = applyCoupon;
const getApplicableCoupons = async (req, res) => {
    try {
        const { amount, vehicleType } = req.query;
        const coupons = await couponsStore.read();
        const applicableCoupons = coupons.filter((c) => c.isActive &&
            new Date(c.validUntil) > new Date() &&
            parseFloat(amount) >= c.minAmount &&
            c.applicableOn.includes(vehicleType)).map((c) => {
            let discount = 0;
            const amt = parseFloat(amount);
            if (c.discountType === 'percentage') {
                discount = Math.min((amt * c.discount) / 100, c.maxDiscount);
            }
            else {
                discount = Math.min(c.discount, c.maxDiscount);
            }
            return {
                ...c,
                calculatedDiscount: Math.round(discount * 100) / 100
            };
        }).sort((a, b) => b.calculatedDiscount - a.calculatedDiscount);
        res.json(applicableCoupons);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch applicable coupons' });
    }
};
exports.getApplicableCoupons = getApplicableCoupons;
