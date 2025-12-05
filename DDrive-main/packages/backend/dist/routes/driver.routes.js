"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const driver_controller_1 = require("../controllers/driver.controller");
const router = (0, express_1.Router)();
router.get('/nearby', driver_controller_1.getNearbyDrivers);
exports.default = router;
