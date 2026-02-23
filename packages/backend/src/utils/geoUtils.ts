import User from '../models/User';

/**
 * Find nearby active and online drivers within a given radius.
 * @param lat Latitude
 * @param lng Longitude
 * @param radiusMeters Radius in meters
 * @returns List of nearby drivers
 */
export const findNearbyDrivers = async (lat: number, lng: number, radiusMeters: number = 5000) => {
  return User.find({
    role: 'driver',
    status: 'ACTIVE',
    isOnline: true,
    isDeleted: false,
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [lng, lat]
        },
        $maxDistance: radiusMeters
      }
    }
  });
};
