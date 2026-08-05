import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { activityLogApi } from '../../api/activityLogApi';
import { DEFAULT_PAGE_SIZE } from '../../utils/constants';

const initialState = {
  items: [],
  hasNextPage: false,
  currentPage: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  status: 'idle',
};

// NOTE: like tickets, GET /activity-logs takes skip/limit and returns a
// plain array - no total count. Pagination is "cursor style": a full page
// coming back means there's likely a next page.
export const fetchActivityLogs = createAsyncThunk(
  'activityLog/fetchList',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { currentPage, pageSize } = getState().activityLog;
      const items = await activityLogApi.getList({
        skip: (currentPage - 1) * pageSize,
        limit: pageSize,
      });
      return { items: Array.isArray(items) ? items : [] };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const activityLogSlice = createSlice({
  name: 'activityLog',
  initialState,
  reducers: {
    setActivityLogPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActivityLogs.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchActivityLogs.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.items;
        state.hasNextPage = action.payload.items.length === state.pageSize;
      })
      .addCase(fetchActivityLogs.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export const { setActivityLogPage } = activityLogSlice.actions;
export default activityLogSlice.reducer;

export const selectActivityLogs = (state) => state.activityLog.items;
export const selectActivityLogStatus = (state) => state.activityLog.status;
export const selectActivityLogPagination = (state) => ({
  currentPage: state.activityLog.currentPage,
  pageSize: state.activityLog.pageSize,
  hasNextPage: state.activityLog.hasNextPage,
  itemCount: state.activityLog.items.length,
});
