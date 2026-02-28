import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URLS, DEFINED_ERROR } from "constants";
import { startLoading, stopLoading } from "redux/reducers";
import { fetcher, handleAPIError } from "utils";

const getUpdates = createAsyncThunk(
  "getUpdates",
  async ({ identifier }, { rejectWithValue, dispatch }) => {
    try {
      const url = identifier
        ? `${API_URLS.UPDATE.ACTIVE_RELEASES}?identifier=${identifier}`
        : API_URLS.UPDATE.ACTIVE_RELEASES;
      const options = {
        method: "GET",
        url,
      };
      dispatch(startLoading());
      const res = await fetcher(options);
      return res;
    } catch (error) {
      handleAPIError({ error });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

export { getUpdates };
