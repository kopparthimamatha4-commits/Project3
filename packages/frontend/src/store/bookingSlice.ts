import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    // initial state placeholder
    currentBooking: null,
};

export const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers: {
        setBooking: (state, action) => {
            state.currentBooking = action.payload;
        },
    },
});

export const { setBooking } = bookingSlice.actions;

export default bookingSlice.reducer;
