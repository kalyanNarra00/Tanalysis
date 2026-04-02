import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = '/api/trades';

// Add new trade
export const addTrade = createAsyncThunk(
    'trades/add',
    async (tradeData, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const response = await axios.post(API_URL, tradeData, config);
            return response.data;
        } catch (error) {
            const message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Get user trades
export const getTrades = createAsyncThunk(
    'trades/getAll',
    async ({ userId, page = 1, limit = 100 }, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const response = await axios.get(`${API_URL}/${userId}?page=${page}&limit=${limit}`, config);
            return response.data;
        } catch (error) {
            const message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Import trades from image
export const importTrades = createAsyncThunk(
    'trades/import',
    async (importData, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const response = await axios.post(`${API_URL}/import`, importData, config);
            return response.data;
        } catch (error) {
            const message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

const initialState = {
    trades: [],
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

export const tradeSlice = createSlice({
    name: 'trade',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addTrade.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(addTrade.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.trades.push(action.payload.trade);
            })
            .addCase(addTrade.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(getTrades.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getTrades.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;

                if (action.payload.currentPage === 1) {
                    state.trades = action.payload.trades || [];
                } else {
                    state.trades = [...state.trades, ...(action.payload.trades || [])];
                }

                state.currentPage = action.payload.currentPage || 1;
                state.totalPages = action.payload.totalPages || 1;
                state.totalCount = action.payload.totalCount || 0;
            })
            .addCase(getTrades.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(importTrades.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(importTrades.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                // If the import returns new trades, we might want to refresh the list or add them
                if (action.payload.trades) {
                    state.trades = [...state.trades, ...action.payload.trades];
                }
            })
            .addCase(importTrades.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { reset } = tradeSlice.actions;
export default tradeSlice.reducer;
