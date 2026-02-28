import { createSlice } from "@reduxjs/toolkit";
import { t } from "i18next";
import { changePassword } from "redux/actions";
import { toast } from "utils";

const initialState = {
  isLoading: false,
};

const ChangePasswordReducer = createSlice({
  name: "changePassword",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(changePassword.fulfilled, (state) => {
      state.isLoading = false;
      toast.showToast(t("password_updated"));
    });
    builder.addCase(changePassword.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(changePassword.rejected, (state, { payload }) => {
      state.isLoading = false;
      toast.showToast(payload?.result || t("password_not_updated"), {
        backgroundColor: "error.600",
      });
    });
  },
});

export default ChangePasswordReducer.reducer;
