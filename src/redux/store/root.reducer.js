import { combineReducers } from "@reduxjs/toolkit";
import {
  AttendanceReducer,
  ChangePasswordReducer,
  ExamMarksReducer,
  LessonReducer,
  MasterDataReducer,
  NotificationListReducer,
  SalaryReducer,
  StudentReducer,
  UserReducer,
  VisitReducer,
  AppUpdateReducer,
  GlobalReducer,
} from "redux/reducers";

const rootReducer = combineReducers({
  user: UserReducer,
  changePassword: ChangePasswordReducer,
  notificationList: NotificationListReducer,
  students: StudentReducer,
  masterData: MasterDataReducer,
  examMarks: ExamMarksReducer,
  visit: VisitReducer,
  attendance: AttendanceReducer,
  lesson: LessonReducer,
  salary: SalaryReducer,
  appUpdate: AppUpdateReducer,
  global: GlobalReducer,
});

export default rootReducer;
