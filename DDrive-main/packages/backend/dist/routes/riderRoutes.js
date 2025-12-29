"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const riderController_1 = require("../controllers/riderController");
const router = express_1.default.Router();
router.get('/dashboard', riderController_1.getDashboardData);
router.get('/nearby-drivers', riderController_1.getNearbyDrivers);
router.get('/search', riderController_1.getPoiSuggestions);
router.get('/reverse-geocode', riderController_1.getReverseGeocode);
exports.default = router;
