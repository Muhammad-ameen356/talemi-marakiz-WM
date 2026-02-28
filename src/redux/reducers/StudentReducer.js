import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { t } from "i18next";
import { getStudentsByMadarsaId, updateUserStudentProfile } from "redux/actions";
import { toast } from "utils";

const initialState = {
  isLoading: false,
  students: [],
  studentsWithMarks: [],
};

const StudentReducer = createSlice({
  name: "students",
  initialState,
  reducers: {
    // standard reducer logic, with auto-generated action types per reducer
  },
  extraReducers: (builder) => {
    builder.addCase(updateUserStudentProfile.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      if (payload.entityType === "student") {
        const index = state.students.findIndex((student) => student.id === payload.data[0].id);
        if (index === -1) {
          state.students.push(payload.data[0]);
        } else {
          state.students.splice(index, 1, payload.data[0]);
        }
        toast.showToast(t("data_saved"));
      }
    });
    builder.addCase(getStudentsByMadarsaId.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      state.students = payload.data;
    });

    builder.addMatcher(
      isAnyOf(updateUserStudentProfile.pending, getStudentsByMadarsaId.pending),
      (state) => {
        state.isLoading = true;
      }
    );
    builder.addMatcher(
      isAnyOf(updateUserStudentProfile.rejected, getStudentsByMadarsaId.rejected),
      (state) => {
        state.isLoading = false;
      }
    );
  },
});

export default StudentReducer.reducer;
