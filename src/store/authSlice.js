import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: false,
  userData: null,
};

const authSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    login: (state, action) => {
      console.log('authSlice reducer fired with payload:', action.payload); 
      
      
      const user = action.payload?.userData || action.payload;
      if (!user?.$id) {
        console.warn('authSlice login: Invalid user payload, skipping update'); 
        return;
      }
      console.log('authSlice - setting userData to:', user); 
      state.status = true;
      state.userData = user; 
      console.log('authSlice - new state after update:', { status: state.status, userData: user }); 
    },
    logout: (state) => {
      console.log('authSlice logout reducer fired'); 
      state.status = false;
      state.userData = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;