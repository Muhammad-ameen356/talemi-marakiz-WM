import { createAsyncThunk } from "@reduxjs/toolkit";
import { DEFINED_ERROR, API_URLS } from "constants";
import { startLoading, stopLoading } from "redux/reducers";
import { fetcher, handleAPIError } from "utils";

export const getSalaryById = createAsyncThunk(
  "salary/getSalaryById",
  async ({ id }, { rejectWithValue, dispatch }) => {
    const options = {
      url: API_URLS.SALARY.GET_SALARY + id,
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
