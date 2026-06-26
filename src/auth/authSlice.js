import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import apiClient, {setAuthToken, toErrorMessage} from '../common/api/apiClient';

// POST /auth/login — DummyJSON seeded credentials. Returns a demo token (no
// real security value) + the user object. We keep both in Redux state only.
export const login = createAsyncThunk(
  'auth/login',
  async ({username, password}, {rejectWithValue}) => {
    try {
      const {data} = await apiClient.post('/auth/login', {
        username,
        password,
        expiresInMins: 60,
      });
      // DummyJSON returns the token as `accessToken` (newer) or `token`.
      const token = data.accessToken || data.token;
      setAuthToken(token);
      return {token, user: data};
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);

// GET /auth/me — rehydrate the user object from the current token.
export const fetchMe = createAsyncThunk(
  'auth/me',
  async (_, {rejectWithValue}) => {
    try {
      const {data} = await apiClient.get('/auth/me');
      return data;
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);

const initialState = {
  token: null,
  user: null,
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      setAuthToken(null);
      state.token = null;
      state.user = null;
      state.status = 'idle';
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed.';
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const {logout, clearAuthError} = authSlice.actions;

export const selectAuth = state => state.auth;
export const selectIsAuthenticated = state => Boolean(state.auth.token);
export const selectUser = state => state.auth.user;

export default authSlice.reducer;
