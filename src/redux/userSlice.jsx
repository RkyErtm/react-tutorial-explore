import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";

const initialState = {
    users: [],
    loading: false
}

export const getAllUsers = createAsyncThunk('users', async () => {
    const resp = await axios.get("https://jsonplaceholder.typicode.com/users");
    return resp.data;
})

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        // Http isteği olmaz ise kullanılır
    },
    extraReducers: (builder) => {
        //Http isteği ise kullanılır
        // http isteğinden dönen data action oluyor.
        builder.addCase(getAllUsers.fulfilled, (state, action) => {
            state.users = action.payload;
            // payload veriye erişmeyi sağlıyor.
        })
    }
})

export const {
    // sadece reducer fonksiyonları yazılır buraya
} = userSlice.actions;
export default userSlice.reducer;