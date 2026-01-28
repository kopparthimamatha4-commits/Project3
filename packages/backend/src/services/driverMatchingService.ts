/**
 * Geospatial Driver Matching Service
 * Implements efficient priority-based driver selection algorithm
 */

import { Driver } from '../models/Trip';

export interface Location {
    lat: number;
    lng: number;
}

export interface DriverMatch extends Driver {
    distanceKm: number;
    estimatedArrivalMins: number;
    priorityScore: number;
}

export class DriverMatchingService {
    // Earth's radius in kilometers
    private static readonly EARTH_RADIUS_KM = 6371;

    // Average city driving speed (km/h)
    private static readonly AVG_SPEED_KMH = 30;

    // Configuration
    private static readonly DEFAULT_RADIUS_KM = 5;
    private static readonly MAX_DRIVERS_TO_NOTIFY = 10;

    // Priority weights
    private static readonly DISTANCE_WEIGHT = 0.7; // 70% weight on distance
    private static readonly RATING_WEIGHT = 0.3;   // 30% weight on rating

    /**
     * Calculate distance between two points using Haversine formula
     * Most accurate for short distances (< 100km)
     * Time Complexity: O(1)
     */
    static calculateDistance(point1: Location, point2: Location): number {
        const lat1Rad = this.toRadians(point1.lat);
        const lat2Rad = this.toRadians(point2.lat);
        const deltaLat = this.toRadians(point2.lat - point1.lat);
        const deltaLng = this.toRadians(point2.lng - point1.lng);

        // Haversine formula
        const a =
            Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
            Math.cos(lat1Rad) * Math.cos(lat2Rad) *
            Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return this.EARTH_RADIUS_KM * c;
    }

    /**
     * Calculate priority score for a driver
     * Higher score = better match
     * Score range: 0-100
     */
    private static calculatePriorityScore(
        distanceKm: number,
        rating: number,
        radiusKm: number
    ): number {
        // Distance score: Inverse relationship (closer = higher score)
        // Normalize to 0-100 scale
        const maxDistance = radiusKm;
        const distanceScore = Math.max(0, 100 * (1 - distanceKm / maxDistance));

        // Rating score: Direct relationship (higher rating = higher score)
        // Normalize 0-5 rating to 0-100 scale
        const ratingScore = (rating / 5) * 100;

        // Weighted combination
        const priorityScore =
            (distanceScore * this.DISTANCE_WEIGHT) +
            (ratingScore * this.RATING_WEIGHT);

        return Math.round(priorityScore * 100) / 100; // Round to 2 decimal places
    }

    /**
     * Calculate estimated arrival time in minutes
     */
    private static calculateETA(distanceKm: number): number {
        const hours = distanceKm / this.AVG_SPEED_KMH;
        return Math.ceil(hours * 60); // Convert to minutes and round up
    }

    /**
     * Main algorithm: Find and rank nearby drivers
     * Time Complexity: O(n log n) where n = number of active drivers
     * Space Complexity: O(n)
     * 
     * @param pickupLocation - Rider's pickup location
     * @param availableDrivers - List of online drivers
     * @param radiusKm - Search radius (default: 5km)
     * @param maxResults - Maximum drivers to return (default: 10)
     * @returns Sorted array of matched drivers with priority scores
     */
    static findNearbyDrivers(
        pickupLocation: Location,
        availableDrivers: Driver[],
        radiusKm: number = this.DEFAULT_RADIUS_KM,
        maxResults: number = this.MAX_DRIVERS_TO_NOTIFY
    ): DriverMatch[] {
        console.log(`🔍 Searching for drivers within ${radiusKm}km of pickup location`);
        console.log(`📍 Pickup: (${pickupLocation.lat}, ${pickupLocation.lng})`);
        console.log(`👥 Total available drivers: ${availableDrivers.length}`);

        // Step 1: Filter drivers without location data
        const driversWithLocation = availableDrivers.filter(
            driver => driver.currentLocation &&
                driver.currentLocation.lat &&
                driver.currentLocation.lng
        );

        console.log(`✅ Drivers with valid location: ${driversWithLocation.length}`);

        // Step 2: Calculate distance and filter by radius
        // Time Complexity: O(n)
        const driversInRange: DriverMatch[] = [];

        for (const driver of driversWithLocation) {
            // Safe to use non-null assertion since we filtered for valid locations
            const distance = this.calculateDistance(
                pickupLocation,
                driver.currentLocation!
            );

            // Only include drivers within radius
            if (distance <= radiusKm) {
                const eta = this.calculateETA(distance);
                const priorityScore = this.calculatePriorityScore(
                    distance,
                    driver.rating,
                    radiusKm
                );

                driversInRange.push({
                    ...driver,
                    distanceKm: Math.round(distance * 100) / 100, // Round to 2 decimals
                    estimatedArrivalMins: eta,
                    priorityScore
                });
            }
        }

        console.log(`📍 Drivers within ${radiusKm}km radius: ${driversInRange.length}`);

        // Step 3: Sort by priority score (descending)
        // Time Complexity: O(n log n)
        driversInRange.sort((a, b) => {
            // Primary sort: Priority score (higher is better)
            if (b.priorityScore !== a.priorityScore) {
                return b.priorityScore - a.priorityScore;
            }
            // Secondary sort: Distance (closer is better)
            if (a.distanceKm !== b.distanceKm) {
                return a.distanceKm - b.distanceKm;
            }
            // Tertiary sort: Rating (higher is better)
            return b.rating - a.rating;
        });

        // Step 4: Limit to top N drivers
        const topDrivers = driversInRange.slice(0, maxResults);

        console.log(`🎯 Top ${topDrivers.length} drivers selected for notification:`);
        topDrivers.forEach((driver, index) => {
            console.log(
                `  ${index + 1}. ${driver.name} - ` +
                `${driver.distanceKm}km away, ` +
                `ETA: ${driver.estimatedArrivalMins}min, ` +
                `Rating: ${driver.rating}⭐, ` +
                `Priority: ${driver.priorityScore}`
            );
        });

        return topDrivers;
    }

    /**
     * Quick check if any drivers are available within radius
     * Optimized for fast response
     */
    static hasNearbyDrivers(
        pickupLocation: Location,
        availableDrivers: Driver[],
        radiusKm: number = this.DEFAULT_RADIUS_KM
    ): boolean {
        for (const driver of availableDrivers) {
            if (!driver.currentLocation) continue;

            const distance = this.calculateDistance(
                pickupLocation,
                driver.currentLocation
            );

            if (distance <= radiusKm) {
                return true;
            }
        }
        return false;
    }

    /**
     * Get statistics about driver distribution
     */
    static getDriverDistributionStats(
        pickupLocation: Location,
        availableDrivers: Driver[]
    ): {
        total: number;
        within1km: number;
        within3km: number;
        within5km: number;
        within10km: number;
        avgDistance: number;
    } {
        let within1km = 0;
        let within3km = 0;
        let within5km = 0;
        let within10km = 0;
        let totalDistance = 0;
        let validDrivers = 0;

        for (const driver of availableDrivers) {
            if (!driver.currentLocation) continue;

            const distance = this.calculateDistance(
                pickupLocation,
                driver.currentLocation
            );

            validDrivers++;
            totalDistance += distance;

            if (distance <= 1) within1km++;
            if (distance <= 3) within3km++;
            if (distance <= 5) within5km++;
            if (distance <= 10) within10km++;
        }

        return {
            total: validDrivers,
            within1km,
            within3km,
            within5km,
            within10km,
            avgDistance: validDrivers > 0 ? totalDistance / validDrivers : 0
        };
    }

    /**
     * Convert degrees to radians
     */
    private static toRadians(degrees: number): number {
        return degrees * (Math.PI / 180);
    }

    /**
     * Convert radians to degrees
     */
    private static toDegrees(radians: number): number {
        return radians * (180 / Math.PI);
    }

    /**
     * Calculate bounding box for efficient pre-filtering
     * Useful for database queries with geospatial indexes
     */
    static getBoundingBox(
        center: Location,
        radiusKm: number
    ): {
        minLat: number;
        maxLat: number;
        minLng: number;
        maxLng: number;
    } {
        const latDelta = radiusKm / 111; // 1 degree latitude ≈ 111km
        const lngDelta = radiusKm / (111 * Math.cos(this.toRadians(center.lat)));

        return {
            minLat: center.lat - latDelta,
            maxLat: center.lat + latDelta,
            minLng: center.lng - lngDelta,
            maxLng: center.lng + lngDelta
        };
    }
}

export default DriverMatchingService;
