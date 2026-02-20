import React from 'react';
import { PostAcceptMap, PostAcceptMapProps } from './PostAcceptMap';

/**
 * DriverPickupMap - Specifically for the driver-side screen when going to pickup.
 * Shows the route from the driver's current position to the rider's pickup location,
 * as well as the onward route to the destination.
 */
const DriverPickupMap: React.FC<PostAcceptMapProps> = (props) => {
    return <PostAcceptMap {...props} />;
};

export default DriverPickupMap;
