import express from 'express';
import { getDashboardData, getNearbyDrivers, getPoiSuggestions, getReverseGeocode } from '../controllers/riderController';

const router = express.Router();

router.get('/dashboard', getDashboardData);
router.get('/nearby-drivers', getNearbyDrivers);
router.get('/search', getPoiSuggestions);
router.get('/reverse-geocode', getReverseGeocode);

export default router;
