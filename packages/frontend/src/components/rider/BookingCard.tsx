import React from 'react';
import { BookingCard as BookingCardUI } from '../ui/BookingCard';

export const BookingCard: React.FC = () => {
    return (
        <BookingCardUI
            bookingId="BK001"
            pickupLocation="Current Location"
            dropLocation="Destination"
            status="pending"
            fare={0}
            time="Now"
        />
    );
};
