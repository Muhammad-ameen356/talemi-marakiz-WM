import { createSlice } from "@reduxjs/toolkit";
import { getSalaryById } from "redux/actions";

const initialState = {
  isLoading: false,
  salaryData: [],
};

const SalaryReducer = createSlice({
  name: "salary",
  initialState,
  reducers: {
    // standard reducer logic, with auto-generated action types per reducer
  },
  extraReducers: (builder) => {
    builder.addCase(getSalaryById.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getSalaryById.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      state.salaryData = payload?.data;
    });
    builder.addCase(getSalaryById.rejected, (state) => {
      state.isLoading = false;
    });
  },
});

export default SalaryReducer.reducer;
