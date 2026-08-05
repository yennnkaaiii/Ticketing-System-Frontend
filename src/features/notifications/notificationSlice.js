import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { notificationApi } from '../../api/notificationApi';

const initialState = {
  items: [],
  status: 'idle',
};

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchList',
  async (params, { rejectWithValue }) => {
    try {
      return await notificationApi.getList(params);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// NOTE: backend has no dedicated "unread count" endpoint - unreadCount is
// derived client-side from the fetched notifications list (see selectors).

export const markNotificationRead = createAsyncThunk(
  'notifications/markRead',
  async (id, { rejectWithValue }) => {
    try {
      await notificationApi.markRead(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// NOTE: backend has no bulk "mark all read" endpoint, so this simulates it
// by calling PATCH /notifications/{id}/read once per unread notification.
export const markAllNotificationsRead = createAsyncThunk(
  'notifications/markAllRead',
  async (_, { getState, rejectWithValue }) => {
    try {
      const unreadIds = getState()
        .notifications.items.filter((n) => !n.isRead)
        .map((n) => n.id);
      await Promise.all(unreadIds.map((id) => notificationApi.markRead(id)));
      return true;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.items || action.payload || [];
      })
      .addCase(fetchNotifications.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        const item = state.items.find((n) => n.id === action.payload);
        if (item) item.isRead = true;
      })
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.items.forEach((n) => {
          n.isRead = true;
        });
      });
  },
});

export default notificationSlice.reducer;

export const selectNotifications = (state) => state.notifications.items;
export const selectUnreadCount = (state) =>
  state.notifications.items.filter((n) => !n.isRead).length;
export const selectNotificationStatus = (state) => state.notifications.status;
