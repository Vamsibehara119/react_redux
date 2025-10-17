import { configureStore } from "@reduxjs/toolkit";
import studentSlice from "./slices/studentSlice";
import uiReducer from "./slices/uiSlice";
import statisticsSlice from "./slices/statisticsSlice";
import { loggerMiddleware } from './middleware/loggerMiddleware';
export const store = configureStore({
    reducer: {
        students: studentSlice,
        ui: uiReducer,
        statistics: statisticsSlice
    },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['ui/setLoading', 'ui/setError']
      }
    }).concat(loggerMiddleware),
    devTools: true
});
export default store;   