import { createAsyncThunk } from "@reduxjs/toolkit";
import { DEFINED_ERROR, API_URLS } from "constants";
import { startLoading, stopLoading } from "redux/reducers";
import { fetcher, handleAPIError } from "utils";

// Define async thunk action creator for fetching notification list
export const fetchNotificationList = createAsyncThunk(
  "notificationList/fetchNotificationList",
  async (id, { rejectWithValue, dispatch }) => {
    const options = {
      url: API_URLS.NOTIFICATION_LIST.NOTIFICATION + id,
    };

    try {
      dispatch(startLoading());
      const result = await fetcher(options);
      return result;
    } catch (err) {
      handleAPIError({ error: err });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

export const sendAcknowledgement = createAsyncThunk(
  "notificationList/sendAcknowledgement",
  async (payload, { rejectWithValue, dispatch }) => {
    const options = {
      method: "POST",
      url: API_URLS.NOTIFICATION_LIST.SEND_ACKNOWLEDGMENT,
      data: payload,
    };

    try {
      dispatch(startLoading());
      const result = await fetcher(options);
      return result;
    } catch (err) {
      handleAPIError({ error: err });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);
