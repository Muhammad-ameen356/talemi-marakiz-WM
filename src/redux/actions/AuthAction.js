import { createAsyncThunk } from "@reduxjs/toolkit";
import { DEFINED_ERROR, API_URLS } from "constants";
import { fetcher, handleAPIError } from "utils";
import { startLoading, stopLoading } from "redux/reducers";

const userLogin = createAsyncThunk(
  "user/login",
  async ({ data }, { rejectWithValue, dispatch }) => {
    const options = {
      method: "POST",
      url: API_URLS.AUTH.LOGIN,
      data,
    };

    try {
      dispatch(startLoading());
      const dataResult = await fetcher(options);
      return dataResult;
    } catch (error) {
      handleAPIError({ error, customError: error?.code });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

export { userLogin };
