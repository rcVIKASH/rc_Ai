import { configureStore } from "@reduxjs/toolkit";
import threadReducer from "./slice/threadSlice";
const store = configureStore({
  reducer: {
    thread: threadReducer,
  },
});

export default store;
