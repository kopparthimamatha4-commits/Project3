import { Router } from 'express';
import { searchPlaces, getReverseGeocode } from '../controllers/map.controller';

const router = Router();

router.get('/search', searchPlaces);
router.get('/reverse', getReverseGeocode);

export default router;
