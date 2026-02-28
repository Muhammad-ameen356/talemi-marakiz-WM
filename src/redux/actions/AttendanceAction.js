import { createAsyncThunk } from "@reduxjs/toolkit";
import { DEFINED_ERROR, API_URLS, ATTENDANCE_STATUS_OBJ } from "constants";
import { fetcher, handleAPIError } from "utils";
import { startLoading, stopLoading } from "redux/reducers";

const markAttendanceSendToMarkaz = createAsyncThunk(
  "attendanceData/post",
  async ({ multipleAttendanceReportPayload }, { rejectWithValue, dispatch }) => {
    const options = {
      method: "POST",
      url: API_URLS.ATTENDANCE.ATTENDANCE_SEND_TO_MARKAZ,
    };

    try {
      dispatch(startLoading());
      const data = await Promise.all(
        multipleAttendanceReportPayload.map(async (item, itemIndex) => {
          const apiResponseData = await fetcher({ ...options, data: item });
          return { data: apiResponseData, itemIndex };
        })
      );

      return data;
    } catch (err) {
      handleAPIError({ error: err });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

// Iterate over each item in the updatedStudentLists array using the map function and create an object for each item
const genericStudentDataFun = (shift) =>
  shift?.updatedStudentLists?.map((i) => ({
    // Extract the classId, presenceStatus, and userId from the current item
    classId: i?.classId,
    presenceStatus: i?.attendanceStatus?.value,
    userId: `${i?.id}`,
  }));

const getAttendanceCount = (shift) => {
  if (!shift) return {};

  const updatedStudentLists = shift.updatedStudentLists || [];

  const presentCount = updatedStudentLists.filter(
    (i) => i?.attendanceStatus?.value === ATTENDANCE_STATUS_OBJ[0].value
  ).length;

  const absentCount = updatedStudentLists.filter(
    (i) => i?.attendanceStatus?.value === ATTENDANCE_STATUS_OBJ[1].value
  ).length;

  const rukhsatCount = updatedStudentLists.filter(
    (i) => i?.attendanceStatus?.value === ATTENDANCE_STATUS_OBJ[2].value
  ).length;

  const totalCount = updatedStudentLists?.length;

  return { presentCount, absentCount, rukhsatCount, totalCount };
};

const multipleAttendanceReport = ({ attendanceReport }) =>
  // Iterate over each item in the attendanceReport array using the map function and create a payload for each item

  // this function create payload that matches the requirement of API
  // Initialize the payload object with date, latitude, longitude, and empty shifts array

  attendanceReport?.map((item) => {
    const payload = {
      date: item?.date,
      latitude: `${item.latitude}`,
      longitude: `${item.longitude}`,
      shifts: [],
    };

    // Create an array of shift data, each containing shiftId and attendanceData
    const shiftData = [
      { shiftId: 1, attendanceData: item["1"] },
      { shiftId: 2, attendanceData: item["2"] },
      { shiftId: 3, attendanceData: item["3"] },
    ];

    // Iterate over each shift data in the shiftData array
    shiftData.forEach((shift) => {
      const { shiftId, attendanceData } = shift;

      // Check if attendanceData exists for the current shift
      if (attendanceData) {
        // Call the genericStudentDataFun function to process attendanceData
        const shiftStudentData = genericStudentDataFun(attendanceData);
        // Push a new shift object to the shifts array in the payload
        // with shiftId, students, startTime, and endTime
        payload.shifts.push({
          shiftId,
          students: shiftStudentData,
          startTime: `${item?.date} ${attendanceData?.startTime}:00`,
          endTime: `${item?.date} ${attendanceData?.endTime}:00`,
        });
      }
    });
    // Return the payload for the current item in the map function
    return payload;
  });

export {
  markAttendanceSendToMarkaz,
  genericStudentDataFun,
  getAttendanceCount,
  multipleAttendanceReport,
};
