import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loading: false,
    alert: { open: false, message: 'Success!', severity: 'success' }
}

export const appSlice = createSlice({
    name: "app",
    initialState,
    reducers: {
        showAlert: (state, action) => {
            state.alert = { open: true, severity: 'success', ...action.payload };
        },
        hideAlert: (state) => {
            state.alert.open = false;
        }
    }
});

export const { showAlert, hideAlert } = appSlice.actions;
export default appSlice.reducer;