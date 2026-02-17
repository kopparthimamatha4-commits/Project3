import { Router } from 'express';
import { LocationController } from '../controllers/LocationController';

const router = Router();
const locationController = new LocationController();

// GET /api/locations/search?q=query
router.get('/search', (req, res) => locationController.searchLocations(req, res));

// POST /api/locations/resolve
// Used to refine or confirm coordinates
router.post('/resolve', (req, res) => locationController.resolveLocation(req, res));

export default router;
