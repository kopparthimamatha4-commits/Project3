<<<<<<< HEAD
// Example slice if using Redux, or store if using Zustand
// import { create } from 'zustand';

// export const useBookingStore = create((set) => ({
//   bookings: [],
//   addBooking: (booking) => set((state) => ({ bookings: [...state.bookings, booking] })),
// }));

export const bookingSlice = {};
=======
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    // initial state placeholder
    currentBooking: null,
    rideType: 'standard',
    pickup: null,
    drop: null,
};

export const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers: {
        setBooking: (state, action) => {
            state.currentBooking = action.payload;
        },
        setRideType: (state, action) => {
            state.rideType = action.payload;
        },
        setPickup: (state, action) => {
            state.pickup = action.payload;
        },
        setDrop: (state, action) => {
            state.drop = action.payload;
        },
    },
});

export const { setBooking, setRideType, setPickup, setDrop } = bookingSlice.actions;

export default bookingSlice.reducer;
>>>>>>> origin/feature/all-ui-updates
