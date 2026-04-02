import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = '/api/accounts';

// Get user accounts
export const getAccounts = createAsyncThunk(
    'accounts/getAll',
    async (userId, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const response = await axios.get(`${API_URL}/${userId}`, config);
            return response.data;
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Add new account
export const addAccount = createAsyncThunk(
    'accounts/add',
    async (accountData, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const response = await axios.post(API_URL, accountData, config);
            return response.data;
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Update account status
export const updateAccountStatus = createAsyncThunk(
    'accounts/updateStatus',
    async ({ accountId, status }, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const response = await axios.patch(`${API_URL}/${accountId}/status`, { status }, config);
            return { accountId, status, message: response.data.message };
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Delete account
export const deleteAccount = createAsyncThunk(
    'accounts/delete',
    async (accountId, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const response = await axios.delete(`${API_URL}/${accountId}`, config);
            return { accountId, message: response.data.message };
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

const initialState = {
    accounts: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

export const accountSlice = createSlice({
    name: 'account',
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
            .addCase(getAccounts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getAccounts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.accounts = action.payload.accounts || [];
            })
            .addCase(getAccounts.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(addAccount.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(addAccount.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.accounts.unshift(action.payload.account);
            })
            .addCase(addAccount.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(updateAccountStatus.fulfilled, (state, action) => {
                const account = state.accounts.find(a => a.AccountId === action.payload.accountId);
                if (account) {
                    account.Status = action.payload.status;
                }
            })
            .addCase(deleteAccount.fulfilled, (state, action) => {
                state.accounts = state.accounts.filter(a => a.AccountId !== action.payload.accountId);
            });
    },
});

export const { reset } = accountSlice.actions;
export default accountSlice.reducer;
