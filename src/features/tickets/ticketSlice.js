import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { ticketApi } from '../../api/ticketApi';
import { DEFAULT_PAGE_SIZE } from '../../utils/constants';

const initialState = {
  list: [],
  hasNextPage: false,
  currentPage: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  filters: {
    search: '',
    status: '',
    priority: '',
    type: '',
    picId: '',
  },
  sort: { sortBy: 'createdAt', sortOrder: 'desc' },
  listStatus: 'idle', // idle | loading | succeeded | failed
  listError: null,

  detail: null,
  detailStatus: 'idle',
  detailError: null,

  mutationStatus: 'idle', // create/update/assign in-flight indicator
};

// NOTE: the backend's GET /tickets takes skip/limit (not page/pageSize) and
// returns a plain array - no total count is available, so pagination here
// is "cursor style": we ask for pageSize+1 items and use the extra one only
// to know whether a next page exists, without displaying it.
export const fetchTickets = createAsyncThunk(
  'tickets/fetchList',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { filters, sort, currentPage, pageSize } = getState().tickets;
      const params = {
        skip: (currentPage - 1) * pageSize,
        limit: pageSize,
        ...filters,
        sortBy: sort.sortBy,
        sortOrder: sort.sortOrder,
      };
      Object.keys(params).forEach((key) => {
        if (params[key] === '' || params[key] === null || params[key] === undefined) {
          delete params[key];
        }
      });
      const items = await ticketApi.getList(params);
      return { items: Array.isArray(items) ? items : [] };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchTicketDetail = createAsyncThunk(
  'tickets/fetchDetail',
  async (id, { rejectWithValue }) => {
    try {
      return await ticketApi.getDetail(id);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createTicket = createAsyncThunk(
  'tickets/create',
  async (payload, { rejectWithValue }) => {
    try {
      const data = await ticketApi.create(payload);
      toast.success('Ticket berhasil dibuat');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal membuat ticket');
      return rejectWithValue(err.message);
    }
  }
);

export const updateTicket = createAsyncThunk(
  'tickets/update',
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const data = await ticketApi.update(id, payload);
      toast.success('Ticket berhasil diperbarui');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal memperbarui ticket');
      return rejectWithValue(err.message);
    }
  }
);

export const assignTicket = createAsyncThunk(
  'tickets/assign',
  async ({ id, staffId }, { rejectWithValue }) => {
    try {
      const data = await ticketApi.assign(id, staffId);
      toast.success('Ticket berhasil di-assign');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal assign ticket');
      return rejectWithValue(err.message);
    }
  }
);

export const changeTicketStatus = createAsyncThunk(
  'tickets/changeStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const data = await ticketApi.updateStatus(id, status);
      toast.success('Status ticket berhasil diperbarui');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal mengubah status');
      return rejectWithValue(err.message);
    }
  }
);

export const changeTicketPriority = createAsyncThunk(
  'tickets/changePriority',
  async ({ id, priority }, { rejectWithValue }) => {
    try {
      const data = await ticketApi.updatePriority(id, priority);
      toast.success('Prioritas ticket berhasil diperbarui');
      return data;
    } catch (err) {
      toast.error(err.message || 'Gagal mengubah prioritas');
      return rejectWithValue(err.message);
    }
  }
);

const ticketSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.currentPage = 1;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.currentPage = 1;
    },
    setSort: (state, action) => {
      state.sort = action.payload;
    },
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setPageSize: (state, action) => {
      state.pageSize = action.payload;
      state.currentPage = 1;
    },
    clearTicketDetail: (state) => {
      state.detail = null;
      state.detailStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      // list
      .addCase(fetchTickets.pending, (state) => {
        state.listStatus = 'loading';
        state.listError = null;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.list = action.payload.items;
        // A full page came back -> there's likely a next page.
        state.hasNextPage = action.payload.items.length === state.pageSize;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = action.payload;
      })
      // detail
      .addCase(fetchTicketDetail.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchTicketDetail.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.detail = action.payload;
      })
      .addCase(fetchTicketDetail.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload;
      })
      // create
      .addCase(createTicket.pending, (state) => {
        state.mutationStatus = 'loading';
      })
      .addCase(createTicket.fulfilled, (state) => {
        state.mutationStatus = 'succeeded';
      })
      .addCase(createTicket.rejected, (state) => {
        state.mutationStatus = 'failed';
      })
      // update / assign / status / priority all refresh detail
      // NOTE: addMatcher must always be registered after every addCase call
      .addMatcher(
        (action) =>
          [updateTicket.fulfilled, assignTicket.fulfilled, changeTicketStatus.fulfilled, changeTicketPriority.fulfilled].some(
            (thunk) => thunk.type === action.type
          ),
        (state, action) => {
          state.detail = action.payload;
          const idx = state.list.findIndex((t) => t.id === action.payload.id);
          if (idx !== -1) state.list[idx] = action.payload;
        }
      );
  },
});

export const { setFilters, resetFilters, setSort, setPage, setPageSize, clearTicketDetail } =
  ticketSlice.actions;
export default ticketSlice.reducer;

// Selectors
export const selectTicketList = (state) => state.tickets.list;
export const selectTicketListStatus = (state) => state.tickets.listStatus;
export const selectTicketPagination = (state) => ({
  currentPage: state.tickets.currentPage,
  pageSize: state.tickets.pageSize,
  hasNextPage: state.tickets.hasNextPage,
  itemCount: state.tickets.list.length,
});
export const selectTicketFilters = (state) => state.tickets.filters;
export const selectTicketSort = (state) => state.tickets.sort;
export const selectTicketDetail = (state) => state.tickets.detail;
export const selectTicketDetailStatus = (state) => state.tickets.detailStatus;
