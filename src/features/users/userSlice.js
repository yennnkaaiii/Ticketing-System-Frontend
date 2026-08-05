import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userApi } from '../../api/userApi';
import { ROLES } from '../../utils/constants';

const initialState = {
  staffList: [],
  staffStatus: 'idle',
  // Directory of { [userId]: { id, name, email, role } }, used to resolve
  // reporterId/picId/authorId/uploadedBy into display names, since the
  // backend's ticket/comment/attachment responses only include raw user
  // IDs (no name fields, and there is no per-record "include name" option).
  directory: {},
  directoryStatus: 'idle',
};

export const fetchStaffList = createAsyncThunk(
  'users/fetchStaffList',
  async (_, { rejectWithValue }) => {
    try {
      const data = await userApi.getList({ role: ROLES.STAFF_IT, limit: 200 });
      return Array.isArray(data) ? data : data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Fetches (a generously large page of) all users once, to populate the
// name-lookup directory. Good enough for this app's scale; if the org grows
// past `limit` users, this would need real search-by-id support from the
// backend instead.
export const fetchUserDirectory = createAsyncThunk(
  'users/fetchDirectory',
  async (_, { getState, rejectWithValue }) => {
    if (Object.keys(getState().users.directory).length > 0) {
      return null; // already loaded, skip refetching
    }
    try {
      const data = await userApi.getList({ limit: 200 });
      return Array.isArray(data) ? data : data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStaffList.pending, (state) => {
        state.staffStatus = 'loading';
      })
      .addCase(fetchStaffList.fulfilled, (state, action) => {
        state.staffStatus = 'succeeded';
        state.staffList = action.payload;
      })
      .addCase(fetchStaffList.rejected, (state) => {
        state.staffStatus = 'failed';
      })
      .addCase(fetchUserDirectory.pending, (state) => {
        state.directoryStatus = 'loading';
      })
      .addCase(fetchUserDirectory.fulfilled, (state, action) => {
        state.directoryStatus = 'succeeded';
        if (action.payload) {
          action.payload.forEach((user) => {
            state.directory[user.id] = user;
          });
        }
      })
      .addCase(fetchUserDirectory.rejected, (state) => {
        state.directoryStatus = 'failed';
      });
  },
});

export default userSlice.reducer;

export const selectStaffList = (state) => state.users.staffList;
export const selectStaffStatus = (state) => state.users.staffStatus;
export const selectUserDirectory = (state) => state.users.directory;

// Usage: useSelector(selectUserName(ticket.reporterId))
export const selectUserName = (userId) => (state) =>
  userId ? state.users.directory[userId]?.name || `User #${userId}` : '-';
