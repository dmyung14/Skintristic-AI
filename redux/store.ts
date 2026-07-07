import { configureStore } from "@reduxjs/toolkit";
import {userApi} from "./slices/userSlice";
import analysisReducer from "./slices/analysisSlice";
import cameraUiReducer from "./slices/cameraUiSlice";

export const ANALYSIS_STORAGE_KEY = "skinstric-analysis";

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      [userApi.reducerPath]: userApi.reducer,
      analysis: analysisReducer,
      cameraUi: cameraUiReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(userApi.middleware),
  });

  if (typeof window !== "undefined") {
    store.subscribe(() => {
      localStorage.setItem(ANALYSIS_STORAGE_KEY, JSON.stringify(store.getState().analysis));
    });
  }

  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
