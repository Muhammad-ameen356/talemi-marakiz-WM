import { createSlice } from "@reduxjs/toolkit";
import { t } from "i18next";
import { markAttendanceSendToMarkaz } from "redux/actions";
import { toast } from "utils";

const AttendanceReducer = createSlice({
  name: "attendanceReducer",
  initialState: {
    studentListsForReset: [],
    updatedStudentLists: [],
    filteredStudentList: [],
    attendanceReport: [],
    isLoading: false,
  },
  reducers: {
    attendanceStatusObjInUserList: (state, { payload: { userList } }) => {
      // Getting user list from master Data in screen and send as payload { userList } in this function
      // in user list we want to add an object in each item and updated code will save in new state
      const updatedObj = userList?.map((item) => ({
        ...item,
        attendanceStatus: {
          label: "ح",
          value: "p",
        },
      }));
      state.updatedStudentLists = updatedObj;
      state.studentListsForReset = updatedObj;
    },
    updateAttendance: (state, { payload: { item, value } }) => {
      // Update attendance status
      const afterChangeState = state?.updatedStudentLists?.findIndex((i) => i.id === item.id);
      state.updatedStudentLists[afterChangeState].attendanceStatus = value;

      const afterChangeFilteredState = state?.filteredStudentList?.findIndex(
        (i) => i.id === item.id
      );
      state.filteredStudentList[afterChangeFilteredState].attendanceStatus = value;
    },

    filterListByStudentType: (state, { payload: { item } }) => {
      // Filter by student type like nazra, hifz or qaida student
      const filteredStudentList =
        item.classId === "all"
          ? state.updatedStudentLists
          : state.updatedStudentLists.filter((e) => e.classId === item.classId);

      return {
        ...state,
        filteredStudentList,
      };
    },
    addAttendanceToReducer: (
      state,
      { payload: { date, shiftId, updatedStudentLists, startTime, endTime, latitude, longitude } }
    ) => {
      // In attendanceReport state each {} report have a unique date because each day only one report added
      // so this line find item by date if found return item index if not return -1
      const attendanceReportIndex = state?.attendanceReport?.findIndex((i) => i.date === date);
      if (attendanceReportIndex < 0) {
        // shiftId have morning = 0 afternoon = 1 and evening = 2 shift
        state.attendanceReport.push({
          date, // The date of the attendance report
          shiftId, // The ID of the shift
          // Using the value of shiftId as a dynamic key
          [shiftId.value]: { startTime, endTime, updatedStudentLists },
          latitude,
          longitude,
        });
      } else {
        // This code is modifying an existing attendance report within the attendanceReport array. It accesses the specific attendance report using the attendanceReportIndex variable as the index. Inside the selected attendance report object, it creates or updates a nested object with the key as shiftId.value. This key is likely dynamically generated based on the value property of the shiftId object.
        state.attendanceReport[attendanceReportIndex] = {
          ...state.attendanceReport[attendanceReportIndex],
          latitude,
          longitude,
          [shiftId.value]: {
            startTime,
            endTime,
            updatedStudentLists,
            latitude,
            longitude,
          },
        };
      }
      state.isLoading = false;
      toast.showToast(t("attendance_marked"));
    },
    attendanceRecordCheckAndRefill: (state, { payload: { findByDateInAttReport, shiftValue } }) => {
      const { updatedStudentLists } = findByDateInAttReport[shiftValue] || {};
      const filteredStudentList = updatedStudentLists || state.studentListsForReset;

      return {
        ...state,
        filteredStudentList,
        updatedStudentLists: filteredStudentList,
      };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(markAttendanceSendToMarkaz.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      payload?.map(
        ({ itemIndex, data }) =>
          data?.status === "OK" && state.attendanceReport.splice(itemIndex, 1)
      );
    });
    builder.addCase(markAttendanceSendToMarkaz.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(markAttendanceSendToMarkaz.rejected, (state) => {
      state.isLoading = false;
    });
  },
});

const {
  attendanceStatusObjInUserList,
  updateAttendance,
  filterListByStudentType,
  addAttendanceToReducer,
  attendanceRecordCheckAndRefill,
} = AttendanceReducer.actions;
export {
  attendanceStatusObjInUserList,
  updateAttendance,
  filterListByStudentType,
  addAttendanceToReducer,
  attendanceRecordCheckAndRefill,
};

export default AttendanceReducer.reducer;
