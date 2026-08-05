import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../../api/authApi';

const storedUser = (() => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

const initialState = {
  user: storedUser,
  accessToken: localStorage.getItem('accessToken') || null,
  isAuthenticated: Boolean(localStorage.getItem('accessToken')),
  initialized: false,
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
};

// Normalizes a login response into { accessToken }. Handles both the
// snake_case shape common in FastAPI/OAuth2 (`access_token`) and a camelCase
// shape (`accessToken`), since the backend team has not confirmed which one
// is returned. Adjust here first if login stops working after integration.
function extractAccessToken(data) {
  return data?.accessToken || data?.access_token || data?.token || null;
}

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const loginResponse = await authApi.login(credentials);
    const accessToken = extractAccessToken(loginResponse);
    if (!accessToken) {
      return rejectWithValue('Respons login tidak mengandung access token');
    }
    // Persist immediately so the /me request below is sent with the token attached
    localStorage.setItem('accessToken', accessToken);

    // The backend's /login is expected to return only the token, so the
    // user profile (including role for RBAC) is fetched separately via /me.
    // If /login already returns a full user object, this still works fine -
    // we simply merge/overwrite with the freshest data from /me.
    const user = loginResponse.user || (await authApi.getMe());

    return { user, accessToken };
  } catch (err) {
    localStorage.removeItem('accessToken');
    return rejectWithValue(err.message || 'Login gagal');
  }
});

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const data = await authApi.getMe();
      return data;
    } catch (err) {
      return rejectWithValue(err.message || 'Gagal memuat profil');
    }
  }
);

// Validate a persisted JWT before protected routes render. The backend does
// not provide a refresh endpoint, so an invalid or expired token ends the
// session and the user must log in again.
export const initializeSession = createAsyncThunk(
  'auth/initializeSession',
  async (_, { getState, rejectWithValue }) => {
    if (!getState().auth.accessToken) return null;

    try {
      return await authApi.getMe();
    } catch (err) {
      return rejectWithValue(err.message || 'Sesi tidak valid');
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logout', async (_, { getState }) => {
  const accessToken = getState().auth.accessToken;

  try {
    await authApi.logout(accessToken);
  } catch {
    // ignore server errors on logout, clear local session regardless
  }
  return true;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, accessToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.isAuthenticated = true;
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('accessToken', accessToken);
    },
    updateUserProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    clearCredentials: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const { user, accessToken } = action.payload;
        state.user = user;
        state.accessToken = accessToken;
        state.isAuthenticated = true;
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('accessToken', accessToken);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        localStorage.setItem('user', JSON.stringify(action.payload));
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
      })
      .addCase(initializeSession.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(initializeSession.fulfilled, (state, action) => {
        state.initialized = true;
        state.status = 'idle';
        state.error = null;

        if (action.payload) {
          state.user = action.payload;
          state.isAuthenticated = true;
          localStorage.setItem('user', JSON.stringify(action.payload));
        } else {
          state.user = null;
          state.accessToken = null;
          state.isAuthenticated = false;
          localStorage.removeItem('user');
          localStorage.removeItem('accessToken');
        }
      })
      .addCase(initializeSession.rejected, (state) => {
        state.initialized = true;
        state.status = 'idle';
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
      })
      .addCase(logoutUser.pending, (state) => {
        // Local logout is immediate. The request keeps the captured token so
        // the backend can still invalidate/revoke its server-side session.
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
      });
  },
});

export const { setCredentials, updateUserProfile, clearCredentials } = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUserRole = (state) => state.auth.user?.role;
export const selectAuthInitialized = (state) => state.auth.initialized;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
