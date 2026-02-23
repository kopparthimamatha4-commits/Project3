import Rating from '../models/Rating';
import User from '../models/User';
import mongoose from 'mongoose';

/**
 * Update the average rating for a driver based on all ratings received.
 * @param driverId Driver's user ID
 */
export const updateDriverRating = async (driverId: string | mongoose.Types.ObjectId) => {
  const result = await Rating.aggregate([
    { $match: { driverId: new mongoose.Types.ObjectId(driverId.toString()) } },
    {
      $group: {
        _id: '$driverId',
        averageRating: { $avg: '$driverRating' },
        totalRatings: { $sum: 1 }
      }
    }
  ]);

  if (result.length > 0) {
    const { averageRating, totalRatings } = result[0];
    await User.findByIdAndUpdate(driverId, {
      rating: parseFloat(averageRating.toFixed(1)),
      totalRatings // Assuming this field exists or adding it for stats
    });
  }
};

/**
 * Update the average rating for a rider based on all ratings received.
 * @param riderId Rider's user ID
 */
export const updateRiderRating = async (riderId: string | mongoose.Types.ObjectId) => {
  const result = await Rating.aggregate([
    { $match: { riderId: new mongoose.Types.ObjectId(riderId.toString()) } },
    {
      $group: {
        _id: '$riderId',
        averageRating: { $avg: '$riderRating' },
        totalRatings: { $sum: 1 }
      }
    }
  ]);

  if (result.length > 0) {
    const { averageRating } = result[0];
    await User.findByIdAndUpdate(riderId, {
      rating: parseFloat(averageRating.toFixed(1))
    });
  }
};
