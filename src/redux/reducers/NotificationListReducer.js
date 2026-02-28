import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { fetchNotificationList, sendAcknowledgement } from "redux/actions";

// Define initial state
const initialState = {
  data: [],
  loading: false,
};

// Create slice
const NotificationListReducer = createSlice({
  name: "notificationList",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotificationList.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.data = payload;
      })
      .addCase(sendAcknowledgement.fulfilled, (state) => {
        state.loading = false;
      });

    builder.addMatcher(
      isAnyOf(sendAcknowledgement.pending, fetchNotificationList.pending),
      (state) => {
        state.loading = true;
      }
    );

    builder.addMatcher(
      isAnyOf(sendAcknowledgement.rejected, fetchNotificationList.rejected),
      (state) => {
        state.loading = false;
      }
    );
  },
});

// Export reducer
export default NotificationListReducer.reducer;
