import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import courseReducer from "./courseSlice";
import adminReducer from "./adminSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: courseReducer,
    admin: adminReducer,
  },
});