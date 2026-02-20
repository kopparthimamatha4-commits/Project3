import React from 'react';
import { PostAcceptMap, PostAcceptMapProps } from './PostAcceptMap';

/**
 * RiderAssignedMap - Specifically for the rider-side screen when a driver is assigned.
 * Shows the same premium map visual as the driver side for consistency.
 */
const RiderAssignedMap: React.FC<PostAcceptMapProps> = (props) => {
    return <PostAcceptMap {...props} />;
};

export default RiderAssignedMap;
