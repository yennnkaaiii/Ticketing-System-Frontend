import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { attachmentApi } from '../../api/attachmentApi';

const initialState = {
  items: [],
  status: 'idle',
  uploadProgress: 0,
  uploading: false,
};

export const fetchAttachments = createAsyncThunk(
  'attachments/fetchList',
  async (ticketId, { rejectWithValue }) => {
    try {
      return await attachmentApi.getList(ticketId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const uploadAttachment = createAsyncThunk(
  'attachments/upload',
  async ({ ticketId, file }, { dispatch, rejectWithValue }) => {
    try {
      const data = await attachmentApi.upload(ticketId, file, (progressEvent) => {
        const percent = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
        dispatch(setUploadProgress(percent));
      });
      toast.success('File berhasil diunggah');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal mengunggah file');
      return rejectWithValue(err.message);
    }
  }
);

// NOTE: this backend does not expose a DELETE /attachments/{id} endpoint,
// so attachment removal is intentionally not implemented here.

const attachmentSlice = createSlice({
  name: 'attachments',
  initialState,
  reducers: {
    setUploadProgress: (state, action) => {
      state.uploadProgress = action.payload;
    },
    clearAttachments: (state) => {
      state.items = [];
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAttachments.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAttachments.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.items || action.payload || [];
      })
      .addCase(fetchAttachments.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(uploadAttachment.pending, (state) => {
        state.uploading = true;
        state.uploadProgress = 0;
      })
      .addCase(uploadAttachment.fulfilled, (state, action) => {
        state.uploading = false;
        state.uploadProgress = 0;
        state.items.push(action.payload);
      })
      .addCase(uploadAttachment.rejected, (state) => {
        state.uploading = false;
        state.uploadProgress = 0;
      });
  },
});

export const { setUploadProgress, clearAttachments } = attachmentSlice.actions;
export default attachmentSlice.reducer;

export const selectAttachments = (state) => state.attachments.items;
export const selectAttachmentUploading = (state) => state.attachments.uploading;
export const selectAttachmentUploadProgress = (state) => state.attachments.uploadProgress;
