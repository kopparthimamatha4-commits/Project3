"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const driver_controller_1 = require("../controllers/driver.controller");
const driver_controller_new_1 = require("../controllers/driver.controller.new");
const router = (0, express_1.Router)();
router.get('/nearby', driver_controller_1.getNearbyDrivers);
router.get('/profile', driver_controller_1.getDriverProfile);
// Trip History
router.get('/trips/:driverId/history', driver_controller_new_1.getTripHistory);
// Driver Status (Online/Offline)
router.get('/status/:driverId', driver_controller_new_1.getDriverStatus);
router.put('/status/:driverId', driver_controller_new_1.updateDriverStatus);
exports.default = router;
