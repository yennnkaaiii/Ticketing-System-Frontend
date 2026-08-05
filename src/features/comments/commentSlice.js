import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { commentApi } from '../../api/commentApi';

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  mutationStatus: 'idle',
};

export const fetchComments = createAsyncThunk(
  'comments/fetchList',
  async (ticketId, { rejectWithValue }) => {
    try {
      return await commentApi.getList(ticketId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addComment = createAsyncThunk(
  'comments/add',
  async ({ ticketId, content }, { rejectWithValue }) => {
    try {
      const data = await commentApi.create(ticketId, content);
      toast.success('Komentar ditambahkan');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal menambah komentar');
      return rejectWithValue(err.message);
    }
  }
);

// NOTE: comment update/delete endpoints are not nested under /tickets/{id}
// in this backend - only commentId is needed.
export const editComment = createAsyncThunk(
  'comments/edit',
  async ({ commentId, content }, { rejectWithValue }) => {
    try {
      const data = await commentApi.update(commentId, content);
      toast.success('Komentar diperbarui');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal memperbarui komentar');
      return rejectWithValue(err.message);
    }
  }
);

export const removeComment = createAsyncThunk(
  'comments/remove',
  async ({ commentId }, { rejectWithValue }) => {
    try {
      await commentApi.remove(commentId);
      toast.success('Komentar dihapus');
      return commentId;
    } catch (err) {
      toast.error(err.message || 'Gagal menghapus komentar');
      return rejectWithValue(err.message);
    }
  }
);

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    clearComments: (state) => {
      state.items = [];
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.items || action.payload || [];
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(editComment.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(removeComment.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
      });
  },
});

export const { clearComments } = commentSlice.actions;
export default commentSlice.reducer;

export const selectComments = (state) => state.comments.items;
export const selectCommentsStatus = (state) => state.comments.status;
