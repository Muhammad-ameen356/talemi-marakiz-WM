export { userLogin } from "./AuthAction";
export { changePassword } from "./ChangePasswordAction";
export { fetchNotificationList, sendAcknowledgement } from "./NotificationListAction";
export { getStudentsByMadarsaId } from "./StudentAction";
export { fetchMasterData, updateLessonStatus } from "./MasterDataAction";
export {
  saveExamMarks,
  sendExamMarks,
  getExamsByMadarsaIds,
  manipulateExamReportsData,
} from "./ExamMarksActions";
export {
  markAttendanceSendToMarkaz,
  genericStudentDataFun,
  getAttendanceCount,
  multipleAttendanceReport,
} from "./AttendanceAction";
export { getSalaryById } from "./SalaryAction";
export { lessonStatusSendToMarkaz } from "./LessonStatusAction";
export { updateUserStudentProfile } from "./UpdateUserStudentProfileAction";
export { visitsSendToMarkaz } from "./VisitAction";
export { getUpdates } from "./AppUpdateAction";
