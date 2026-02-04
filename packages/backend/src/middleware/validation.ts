import { Request, Response, NextFunction } from 'express';
import { body, param, query, validationResult } from 'express-validator';

/**
 * Middleware to check validation results
 */
export const validate = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array()
        });
    }
    next();
};

/**
 * Auth validation rules
 */
export const authValidation = {
    requestOTP: [
        body('phone')
            .trim()
            .matches(/^[0-9]{10}$/)
            .withMessage('Phone number must be 10 digits'),
        validate
    ],

    verifyOTP: [
        body('phone')
            .trim()
            .matches(/^[0-9]{10}$/)
            .withMessage('Phone number must be 10 digits'),
        body('otp')
            .trim()
            .isLength({ min: 6, max: 6 })
            .withMessage('OTP must be 6 digits'),
        validate
    ],

    login: [
        body('identifier')
            .trim()
            .notEmpty()
            .withMessage('Email or Phone is required'),
        body('password')
            .trim()
            .notEmpty()
            .withMessage('Password is required'),
        validate
    ],

    completeSignup: [
        body('fullName')
            .trim()
            .isLength({ min: 2, max: 100 })
            .withMessage('Full name must be between 2 and 100 characters')
            .matches(/^[a-zA-Z\s]+$/)
            .withMessage('Full name can only contain letters and spaces'),
        body('email')
            .optional()
            .trim()
            .isEmail()
            .normalizeEmail()
            .withMessage('Invalid email address'),
        body('password')
            .optional()
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters'),
        body('gender')
            .optional()
            .customSanitizer(value => value ? value.toLowerCase() : value)
            .isIn(['male', 'female', 'other'])
            .withMessage('Invalid gender'),
        validate
    ]
};

/**
 * Vehicle validation rules
 */
export const vehicleValidation = {
    add: [
        body('vehicleModel')
            .trim()
            .isLength({ min: 2, max: 50 })
            .withMessage('Vehicle model is required'),
        body('brand')
            .trim()
            .isLength({ min: 2, max: 50 })
            .withMessage('Brand is required'),
        body('year')
            .isInt({ min: 1990, max: new Date().getFullYear() + 1 })
            .withMessage('Invalid year'),
        body('color')
            .trim()
            .isLength({ min: 2, max: 30 })
            .withMessage('Color is required'),
        body('plateNumber')
            .trim()
            .matches(/^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/)
            .withMessage('Invalid plate number format (e.g., TS09AB1234)'),
        body('transmission')
            .isIn(['manual', 'automatic'])
            .withMessage('Invalid transmission type'),
        body('fuelType')
            .isIn(['petrol', 'diesel', 'electric', 'hybrid'])
            .withMessage('Invalid fuel type'),
        body('seatingCapacity')
            .isInt({ min: 2, max: 8 })
            .withMessage('Seating capacity must be between 2 and 8'),
        validate
    ],

    update: [
        param('vehicleId')
            .isMongoId()
            .withMessage('Invalid vehicle ID'),
        body('vehicleModel')
            .optional()
            .trim()
            .isLength({ min: 2, max: 50 }),
        body('brand')
            .optional()
            .trim()
            .isLength({ min: 2, max: 50 }),
        body('year')
            .optional()
            .isInt({ min: 1990, max: new Date().getFullYear() + 1 }),
        body('color')
            .optional()
            .trim()
            .isLength({ min: 2, max: 30 }),
        body('transmission')
            .optional()
            .isIn(['manual', 'automatic']),
        body('fuelType')
            .optional()
            .isIn(['petrol', 'diesel', 'electric', 'hybrid']),
        validate
    ],

    delete: [
        param('vehicleId')
            .isMongoId()
            .withMessage('Invalid vehicle ID'),
        validate
    ]
};

/**
 * Booking validation rules
 */
export const bookingValidation = {
    create: [
        body('vehicleId')
            .isMongoId()
            .withMessage('Invalid vehicle ID'),
        body('pickupLocation.lat')
            .isFloat({ min: -90, max: 90 })
            .withMessage('Invalid pickup latitude'),
        body('pickupLocation.lng')
            .isFloat({ min: -180, max: 180 })
            .withMessage('Invalid pickup longitude'),
        body('pickupLocation.address')
            .trim()
            .isLength({ min: 5, max: 200 })
            .withMessage('Pickup address is required'),
        body('dropoffLocation.lat')
            .isFloat({ min: -90, max: 90 })
            .withMessage('Invalid dropoff latitude'),
        body('dropoffLocation.lng')
            .isFloat({ min: -180, max: 180 })
            .withMessage('Invalid dropoff longitude'),
        body('dropoffLocation.address')
            .trim()
            .isLength({ min: 5, max: 200 })
            .withMessage('Dropoff address is required'),
        body('bookingType')
            .isIn(['daily', 'hourly', 'outstation'])
            .withMessage('Invalid booking type'),
        validate
    ],

    rate: [
        param('bookingId')
            .isMongoId()
            .withMessage('Invalid booking ID'),
        body('score')
            .isInt({ min: 1, max: 5 })
            .withMessage('Rating must be between 1 and 5'),
        body('comment')
            .optional()
            .trim()
            .isLength({ max: 500 })
            .withMessage('Comment too long'),
        validate
    ]
};

/**
 * Location validation rules
 */
export const locationValidation = {
    add: [
        body('label')
            .isIn(['home', 'office', 'other'])
            .withMessage('Invalid label'),
        body('customLabel')
            .optional()
            .trim()
            .isLength({ min: 2, max: 50 }),
        body('address')
            .trim()
            .isLength({ min: 5, max: 200 })
            .withMessage('Address is required'),
        body('lat')
            .isFloat({ min: -90, max: 90 })
            .withMessage('Invalid latitude'),
        body('lng')
            .isFloat({ min: -180, max: 180 })
            .withMessage('Invalid longitude'),
        validate
    ]
};

/**
 * Document validation rules
 */
export const documentValidation = {
    upload: [
        body('type')
            .isIn(['license', 'pcc', 'vehicle_rc', 'insurance', 'other'])
            .withMessage('Invalid document type'),
        body('documentNumber')
            .optional()
            .trim()
            .isLength({ min: 5, max: 50 }),
        body('expiryDate')
            .optional()
            .isISO8601()
            .withMessage('Invalid expiry date'),
        validate
    ]
};

/**
 * Profile validation rules
 */
export const profileValidation = {
    update: [
        body('name')
            .optional()
            .trim()
            .isLength({ min: 2, max: 100 })
            .matches(/^[a-zA-Z\s]+$/)
            .withMessage('Name can only contain letters and spaces'),
        body('email')
            .optional()
            .trim()
            .isEmail()
            .normalizeEmail(),
        body('preferences.language')
            .optional()
            .isIn(['en', 'hi', 'te', 'ta', 'kn'])
            .withMessage('Invalid language'),
        body('preferences.notificationEnabled')
            .optional()
            .isBoolean(),
        validate
    ]
};

/**
 * Sanitize user input to prevent XSS
 */
export const sanitizeInput = (req: Request, res: Response, next: NextFunction) => {
    // Remove any HTML tags from string inputs
    const sanitize = (obj: any): any => {
        if (typeof obj === 'string') {
            return obj.replace(/<[^>]*>/g, '').trim();
        }
        if (Array.isArray(obj)) {
            return obj.map(sanitize);
        }
        if (typeof obj === 'object' && obj !== null) {
            const sanitized: any = {};
            for (const key in obj) {
                sanitized[key] = sanitize(obj[key]);
            }
            return sanitized;
        }
        return obj;
    };

    // Sanitize body (can be reassigned)
    if (req.body) {
        req.body = sanitize(req.body);
    }

    // Sanitize query params (modify in place)
    if (req.query) {
        Object.keys(req.query).forEach(key => {
            const value = req.query[key];
            if (typeof value === 'string') {
                (req.query as any)[key] = value.replace(/<[^>]*>/g, '').trim();
            }
        });
    }

    // Sanitize route params (modify in place)
    if (req.params) {
        Object.keys(req.params).forEach(key => {
            const value = req.params[key];
            if (typeof value === 'string') {
                (req.params as any)[key] = value.replace(/<[^>]*>/g, '').trim();
            }
        });
    }

    next();
};

/**
 * Rate limiting helper
 */
export const rateLimitConfig = {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
};

/**
 * OTP rate limiting (stricter)
 */
export const otpRateLimitConfig = {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit to 5 OTP requests per 15 minutes
    message: 'Too many OTP requests. Please try again later.'
};
