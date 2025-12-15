import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
  message: "",
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.message = "";
    },
    decrement: (state) => {
      if (state.value > 0) {
        state.value -= 1;
        state.message = "";
      } else {
        state.message = "Value cannot go below zero";
      }
    },
    reset: (state) => {
      state.value = 0;
      state.message = "";
    },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;

export const selectCount = (state) => state.counter.value;
export const selectMessage = (state) => state.counter.message;

export default counterSlice.reducer;
