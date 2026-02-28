import { createSlice } from "@reduxjs/toolkit";
import { visitsSendToMarkaz } from "redux/actions/VisitAction";

const initialState = {
  isLoading: false,
  formData: [],
  formDataByMadarsaId: {},
};

const VisitReducer = createSlice({
  name: "visit",
  initialState,
  reducers: {
    submitFormInReducer: (state, { payload }) => {
      state.isLoading = false;
      state.formData.push(payload.data);
    },
    updateFormData: (state) => {
      const cloneFormData = JSON.parse(JSON.stringify(state.formData));
      state.formData = cloneFormData.map((el) => {
        el.isSend = true;
        return el;
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(visitsSendToMarkaz.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(visitsSendToMarkaz.fulfilled, (state) => {
      state.isLoading = false;
    });
    builder.addCase(visitsSendToMarkaz.rejected, (state) => {
      state.isLoading = false;
    });
  },
});

const { submitFormInReducer, updateFormData } = VisitReducer.actions;

export { submitFormInReducer, updateFormData };

export default VisitReducer.reducer;
