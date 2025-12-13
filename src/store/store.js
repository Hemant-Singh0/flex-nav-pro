import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./Slice/counterSlice";
import usersReducer from "./Slice/usersSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    users: usersReducer,
  },
});
