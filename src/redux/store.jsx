import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slices/productSlice";
import appSlice from "./slices/appSlice";

export const store = configureStore({
    reducer: {
        product: productSlice,
        app: appSlice
    }
})