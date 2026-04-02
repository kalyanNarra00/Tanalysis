import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../modules/Auth/slices/authSlice";
import tradeReducer from "../modules/Trades/slices/tradeSlice";
import accountReducer from "../modules/Accounts/slices/accountSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        trade: tradeReducer,
        account: accountReducer,
    }
});

export default store;    