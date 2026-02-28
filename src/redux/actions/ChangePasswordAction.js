import { createAsyncThunk } from "@reduxjs/toolkit";
import { DEFINED_ERROR, API_URLS } from "constants";
import { fetcher, handleAPIError } from "utils";
import { startLoading, stopLoading } from "redux/reducers";

const changePassword = createAsyncThunk(
  "changePassword/post",
  async ({ payload, token }, { rejectWithValue, dispatch }) => {
    const options = {
      method: "POST",
      url: API_URLS.CHANGE_PASSWORD,
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    };
    try {
      dispatch(startLoading());
      const data = await fetcher(options);
      return data;
    } catch (err) {
      handleAPIError({ error: err });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

export { changePassword };
