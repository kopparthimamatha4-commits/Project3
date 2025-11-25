import { useState } from 'react';

export function useBooking() {
    const [booking, setBooking] = useState(null);

    const createBooking = async (details: any) => {
        console.log('Creating booking', details);
    };

    return { booking, createBooking };
}
