import { createAsyncThunk } from "@reduxjs/toolkit";
import { DEFINED_ERROR, API_URLS } from "constants";
import { startLoading, stopLoading } from "redux/reducers";
import { fetcher, handleAPIError } from "utils";

const getStudentsByMadarsaId = createAsyncThunk(
  "students/getStudentsByMadarsaId",
  async ({ url }, { rejectWithValue, dispatch }) => {
    const options = {
      url: API_URLS.STUDENT.GET_STUDENTS_BY_MADARSA_ID + url,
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

export { getStudentsByMadarsaId };
