import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { dashboardApi } from '../../api/dashboardApi';

const initialState = {
  summary: {
    total: 0,
    open: 0,
    assigned: 0,
    inProgress: 0,
    qa: 0,
    done: 0,
  },
  statusChart: [],
  priorityChart: [],
  status: 'idle',
  error: null,
};

// The backend's GET /dashboard/summary returns:
// { totalTickets, openCount, assignedCount, inProgressCount, qaCount,
//   doneCount, byStatus: [{status,count}], byPriority: [{priority,count}] }
export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await dashboardApi.getSummary();
      return {
        summary: {
          total: data.totalTickets ?? 0,
          open: data.openCount ?? 0,
          assigned: data.assignedCount ?? 0,
          inProgress: data.inProgressCount ?? 0,
          qa: data.qaCount ?? 0,
          done: data.doneCount ?? 0,
        },
        statusChart: data.byStatus || [],
        priorityChart: data.byPriority || [],
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.summary = action.payload.summary;
        state.statusChart = action.payload.statusChart;
        state.priorityChart = action.payload.priorityChart;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default dashboardSlice.reducer;

export const selectDashboardSummary = (state) => state.dashboard.summary;
export const selectStatusChart = (state) => state.dashboard.statusChart;
export const selectPriorityChart = (state) => state.dashboard.priorityChart;
export const selectDashboardStatus = (state) => state.dashboard.status;
