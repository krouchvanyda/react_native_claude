import {configureStore} from '@reduxjs/toolkit';
import authReducer from '../../auth/authSlice';
import cartReducer from '../../cart/cartSlice';
import commentsReducer from '../../home/commentsSlice';

// In-memory store only — no persistence library (per project constraints).
// Cart + session state intentionally reset on app restart.
export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    comments: commentsReducer,
  },
});

export default store;
