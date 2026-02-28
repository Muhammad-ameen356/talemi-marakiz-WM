import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { YEAR_M_D_FORMAT } from "constants";
import { t } from "i18next";
import moment from "moment";
import { updateUserStudentProfile, userLogin } from "redux/actions";
import { toast } from "utils";

const initialState = {
  isLoading: false,
  userData: {},
  userTypeId: 0,
  isLoggedIn: false,
};

const UserReducer = createSlice({
  name: "user",
  initialState,
  reducers: {
    // standard reducer logic, with auto-generated action types per reducer
    userLogout: () => initialState,
    userIsLoggedIn: (state) => {
      state.isLoggedIn = true;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(userLogin.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      state.userData = { ...payload, loginDate: moment().format(YEAR_M_D_FORMAT) };
      state.userTypeId = payload.data.userTypeId;
      state.isLoggedIn = true;
    });
    builder.addCase(updateUserStudentProfile.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      if (payload.entityType === "user") {
        state.userData = {
          ...state.userData,
          data: {
            ...state.userData.data,
            ...(payload.data[0]
              ? Object.entries(payload.data[0]).reduce((acc, [key, value]) => {
                  if (value !== null) {
                    acc[key] = value;
                  }
                  return acc;
                }, {})
              : {}),
          },
        };
        toast.showToast(t("data_saved"));
      }
    });
    builder.addMatcher(isAnyOf(userLogin.pending, updateUserStudentProfile.pending), (state) => {
      state.isLoading = true;
    });
    builder.addMatcher(isAnyOf(userLogin.rejected, updateUserStudentProfile.rejected), (state) => {
      state.isLoading = false;
    });
  },
});

const { userIsLoggedIn, userLogout } = UserReducer.actions;

export { userIsLoggedIn, userLogout };
export default UserReducer.reducer;
