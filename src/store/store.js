import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./Slice/counterSlice";
import usersReducer from "./Slice/usersSlice";
import authReducer from "./Slice/authSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    users: usersReducer,
    auth: authReducer,
  },
});
