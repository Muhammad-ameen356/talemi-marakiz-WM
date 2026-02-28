import { createSlice } from "@reduxjs/toolkit";
import { getUpdates } from "redux/actions";

const INITIAL_STATE = {
  releases: [],
  loader: false,
  appVersion: "",
};

const AppUpdateReducer = createSlice({
  name: "appUpdate",
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUpdates.fulfilled, (state, { payload }) => {
      state.loader = false;
      state.releases = payload;
      state.appVersion = payload[payload.length - 1]?.appVersion;
    });
    builder.addCase(getUpdates.pending, (state) => {
      state.loader = true;
    });
    builder.addCase(getUpdates.rejected, (state) => {
      state.loader = false;
    });
  },
});

export default AppUpdateReducer.reducer;
