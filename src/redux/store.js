import { configureStore } from "@reduxjs/toolkit";
import { phonebookReducer } from "./homebookSlice";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";
const persistConfig = {
  key: "Contacts",
  storage,
};
const persistedReducer = persistReducer(persistConfig, phonebookReducer);
export const store = configureStore({
  reducer: persistedReducer,
});
export const persist = persistStore(store);
