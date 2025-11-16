import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedSeats: [],
  customerName: '',
  seatsRequested: '',
  isSelecting: false,
  confirmed: false,
};

const seatSlice = createSlice({
  name: 'seats',
  initialState,
  reducers: {
    setCustomerName: (state, action) => {
      state.customerName = action.payload;
    },
    setSeatsRequested: (state, action) => {
      state.seatsRequested = action.payload;
    },
    toggleSeat: (state, action) => {
      const seatId = action.payload;
      const index = state.selectedSeats.indexOf(seatId);
      if (index > -1) {
        state.selectedSeats.splice(index, 1);
      } else {
        if (state.selectedSeats.length < parseInt(state.seatsRequested)) {
          state.selectedSeats.push(seatId);
        }
      }
    },
    setIsSelecting: (state, action) => {
      state.isSelecting = action.payload;
    },
    setConfirmed: (state, action) => {
      state.confirmed = action.payload;
    },
    resetAllState: (state) => {
      state.selectedSeats = [];
      state.customerName = '';
      state.seatsRequested = '';
      state.isSelecting = false;
      state.confirmed = false;
    },
  },
});

export const {
  setCustomerName,
  setSeatsRequested,
  toggleSeat,
  setIsSelecting,
  setConfirmed,
  resetAllState,
} = seatSlice.actions;

export default seatSlice.reducer;
