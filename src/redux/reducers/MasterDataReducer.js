import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { fetchMasterData, sendAcknowledgement, updateLessonStatus } from "redux/actions";
import { USER_ROLE } from "constants";
import { isEmpty } from "lodash";

const { NIGRAN, TEACHER } = USER_ROLE;

const INITIAL_STATE = {
  madaris: [],
  nigranVisitQuestions: [],
  allStudents: [],
  locations: [],
  notifications: [],
  lessonStatus: [],
  studentListByMadarsaId: [],
  userList: [],
  allTehsil: [],
  madarisWithTehsil: [],
  listStudent: [],
  isLoading: false,
  isFetchedMasterData: false,
};

const masterDataReducer = createSlice({
  name: "masterData",
  initialState: INITIAL_STATE,
  reducers: {
    clearAllMasterData: () => INITIAL_STATE,
    markExamDownloaded: (state, { payload: { index } }) => {
      state.allTehsil[index].isExamDownloaded = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMasterData.fulfilled, (state, { payload: { data, userTypeId } }) => {
        state.isLoading = false;
        state.locations = data.locations;
        state.notifications = data.notification;
        state.progress = {};
        if (userTypeId === NIGRAN) {
          console.log("object1");
          state.madaris = data.allMadaris?.data;
          state.nigranVisitQuestions = data.listQuestion?.data;
          state.allStudents = data.allStudents;
          state.locations = data.locations;
          state.notifications = data.notification;
        } else if (userTypeId === TEACHER) {
          console.log("object2");
          state.userList = data.userList?.data;
          state.lessonStatus = data.lessonStatus?.data;
        } else {
          console.log("object3", );
          state.nigranVisitQuestions = data.listQuestion?.data;
          // const madarisWithTehsilClone = JSON.parse(JSON.stringify(state.madarisWithTehsil));
          // state.madarisWithTehsil = data.madarisWithTehsil.data.map((madarsaWithTehsil) => {
          //   const index = madarisWithTehsilClone?.findIndex(
          //     (madarsa) =>
          //       madarsa.id === madarsaWithTehsil.id &&
          //       madarsa.teacherId === madarsaWithTehsil.teacherId
          //   );
          //   return {
          //     ...madarsaWithTehsil,
          //     studentCount: madarisWithTehsilClone?.[index]?.studentCount || 0,
          //   };
          // });
          if (!state.allTehsil?.length) {
            state.allTehsil = data?.allTehsil?.data;

            state.allTehsil.forEach((tehsil) => {
              tehsil.madaris_count = state.madarisWithTehsil.filter(
                (madarsa) => madarsa.tehsilId === tehsil.id
              )?.length;
              tehsil.isExamDownloaded = false;
            });
          } else {
            const existingTehsilReshape = state.allTehsil.reduce((reshape, existingTehsil) => {
              reshape[existingTehsil.id] = existingTehsil;
              return reshape;
            }, {});

            state.allTehsil = data?.allTehsil?.data.map((tehsil) => {
              const existingTehsil = existingTehsilReshape[tehsil.id];
              tehsil.madaris_count = state.madarisWithTehsil.filter(
                (madarsa) => madarsa.tehsilId === tehsil.id
              )?.length;
              tehsil.isExamDownloaded = existingTehsil?.isExamDownloaded ?? false;
              return tehsil;
            });
          }

          if (Array.isArray(data.listStudent.data) && data.listStudent.data?.length > 0) {
            const updatedList = [...state.listStudent];
            const madarisWithTehsil = !isEmpty(state.madarisWithTehsil)
              ? JSON.parse(JSON.stringify(state.madarisWithTehsil))
              : data.madarisWithTehsil?.data;
            data.listStudent.data.forEach((newStudent) => {
              const existingStudentIndex = updatedList.findIndex(
                (student) => student.id === newStudent.id
              );
              if (existingStudentIndex !== -1) {
                // Update existing student data
                updatedList[existingStudentIndex] = {
                  ...updatedList[existingStudentIndex],
                  ...newStudent,
                };
              } else {
                // Add new student to the list
                updatedList.push(newStudent);
                const madarsaIndexToUpdate = madarisWithTehsil?.findIndex(
                  (madarsa) =>
                    madarsa.id === Number(newStudent.madarsaId) &&
                    Number(madarsa.teacherId) === Number(newStudent.teacherId)
                );

                const madarsaToUpdate = madarisWithTehsil[madarsaIndexToUpdate];
                if (madarsaToUpdate) {
                  madarsaToUpdate.studentCount = (madarsaToUpdate?.studentCount || 0) + 1;
                }
              }
            });
            state.madarisWithTehsil = JSON.parse(JSON.stringify(madarisWithTehsil));
            state.listStudent = updatedList;
          }

          state.listQuestion = data.listQuestion;
        }

        state.isFetchedMasterData = true;
      })
      .addCase(sendAcknowledgement.fulfilled, (state, { payload }) => {
        state.notifications.data = state.notifications.data.map((notification) => {
          if (notification.messageid === payload?.data.notificationid) {
            return {
              // 1 is for message viewed by a user.
              ...notification,
              isSeen: 1,
            };
          }
          return notification;
        });
      })
      .addCase(updateLessonStatus.fulfilled, (state, { payload: { data = null } }) => {
        if (data?.length > 0) {
          state.lessonStatus = data;
        }
        state.isLoading = false;
      })
      .addMatcher(isAnyOf(fetchMasterData.pending, updateLessonStatus.pending), (state) => {
        state.isLoading = true;
      })
      .addMatcher(isAnyOf(fetchMasterData.rejected, updateLessonStatus.rejected), (state) => {
        state.isLoading = false;
      });
  },
});
export const { setExtraData, clearAllMasterData, markExamDownloaded, setProgress, clearProgress } =
  masterDataReducer.actions;
export default masterDataReducer.reducer;
