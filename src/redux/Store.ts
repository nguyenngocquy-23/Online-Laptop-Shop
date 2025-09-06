import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/AuthSlice";
import dataReducer from "./slices/DataSlice";
import stepReducer from "./slices/StepSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    data: dataReducer,
    step: stepReducer,
  },
});

// Lấy kiểu dữ liệu RootState và AppDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
