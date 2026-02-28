import { createSlice } from "@reduxjs/toolkit";
import { t } from "i18next";
import { lessonStatusSendToMarkaz } from "redux/actions";
import { toast } from "utils";

const initialState = {
  isLoading: false,
  payloadArray: [],
  studentLessonGiven: [],
};
const LessonReducer = createSlice({
  name: "lessonReducer",
  initialState,
  reducers: {
    // standard reducer logic, with auto-generated action types per reducer

    setPayload: (state, { payload }) => {
      state.payloadArray = [...state.payloadArray, ...payload];
    },

    setLessonGiven: (state, { payload }) => {
      const existingIndex = state.studentLessonGiven?.findIndex((item) => item.id === payload.id);
      if (existingIndex !== -1) {
        state.studentLessonGiven[existingIndex] = payload;
      } else {
        state.studentLessonGiven.push(payload);
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(lessonStatusSendToMarkaz.fulfilled, (state) => {
      state.isLoading = false;
      state.payloadArray = [];
      toast.showToast(t("sent_to_markaz"));
    });
    builder.addCase(lessonStatusSendToMarkaz.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(lessonStatusSendToMarkaz.rejected, (state, { payload }) => {
      state.isLoading = false;
      toast.showToast(payload?.result);
    });
  },
});

export const { setPayload, setLessonGiven } = LessonReducer.actions;

export default LessonReducer.reducer;
