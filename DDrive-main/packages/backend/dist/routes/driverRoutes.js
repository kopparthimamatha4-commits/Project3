"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const driverController_1 = require("../controllers/driverController");
const router = express_1.default.Router();
// Driver queries
router.get('/nearby', driverController_1.getNearbyDrivers);
router.get('/', driverController_1.getAllDrivers);
router.get('/type/:vehicleType', driverController_1.getDriversByType);
router.get('/:driverId', driverController_1.getDriver);
// Driver updates
router.put('/:driverId/location', driverController_1.updateDriverLocation);
router.put('/:driverId/availability', driverController_1.updateDriverAvailability);
exports.default = router;
