import { BASE_URL } from "@env";
import { USER_FORM_ID } from "constants";
import USER_ROLE from "./user-role";

// const BASE_URL = "https://dev-taleemi-marakiz.baitussalam.org";
// const BASE_URL = "https://marakiz.baitussalam.org:8444";
const v2 = "/api/v2";
const API_URLS = {
  AUTH: {
    LOGIN: `${BASE_URL + v2}/security/auth/login`,
  },
  CHANGE_PASSWORD: `${BASE_URL}/security/auth/changePassword`,
  NOTIFICATION_LIST: {
    NOTIFICATION: `${BASE_URL}/org/org/getlistnotification/`,
    SEND_ACKNOWLEDGMENT: `${BASE_URL}/org/org/saveviewers`,
  },
  SAVE_IMAGE: {
    STUDENT: `${BASE_URL + v2}/users/student/saveFile`,
    FEEDBACK: `${BASE_URL + v2}/feedback/saveFile`,
  },
  STUDENT: {
    ADD_STUDENT: `${BASE_URL + v2}/users/student/save`,
    GET_STUDENTS_BY_MADARSA_ID: `${BASE_URL}/users/student/userlistbymadarsa`,
  },
  ATTENDANCE: {
    ATTENDANCE_SEND_TO_MARKAZ: `${BASE_URL}/users/students/attendance`,
  },
  SALARY: {
    GET_SALARY: `${BASE_URL}/users/user/getsalariesbyuser`,
  },
  EXAMS: {
    SAVE_EXAMS: `${BASE_URL + v2}/user/save-exams`,
    GET_EXAM: `${BASE_URL + v2}/user/exam/madarsa`,
  },
  VISIT: {
    VISIT_SEND_TO_MARKAZ: {
      [USER_ROLE.NIGRAN]: `${BASE_URL + v2}/feedback/save-feedback`,
      [USER_ROLE.MARKIZ_NIGRAN]: `${BASE_URL + v2}/user/save-feedback`,
    },
  },
  MASTER_DATA_NIGRAN: {
    GET_MADARIS: `${BASE_URL}/org/org/branch/user/nigrans/`,
    GET_NIGRAN_VISIT_QUESTION: `${BASE_URL + v2}/feedback/list-questions-by-formId/${
      USER_FORM_ID.NIGRAN
    }`,
    GET_ALL_STUDENTS: `${BASE_URL}/users/user/getstudentlist/`,
    GET_LOCATIONS: `${BASE_URL}/locations/locations/listLocations/`,
    GET_NOTIFICATION_BY_ID: `${BASE_URL}/org/org/getlistnotification/`,
  },
  MASTER_DATA_TEACHER: {
    GET_USER_LIST_BY_MADARSA_ID: `${BASE_URL}/users/student/userlistbymadarsa/`,
    GET_LESSON_STATUS_BY_MADARSA_ID: `${
      BASE_URL + v2
    }/users/lessonstatus/getLessonStatusByMadarsaId/`,
    GET_LOCATIONS: `${BASE_URL}/locations/locations/listLocations/`,
    GET_NOTIFICATION_BY_ID: `${BASE_URL}/org/org/getlistnotification/`,
  },
  MASTER_DATA_MARKAZ_NIGRAN: {
    GET_ALL_TEHSIL: `${BASE_URL}/locations/locations/getAllTehsil/`,
    GET_MADARIS_WITH_TEHSIL: `${BASE_URL}/locations/locations/getMadarisWithTehsil`,
    GET_LIST_ALL_STUDENT: `${BASE_URL}/api/v2/user/listAllStudents`,
    GET_MARKAZ_NIGRAN_VISIT_QUESTION: `${BASE_URL + v2}/user/list-exams-questions`,
    GET_NOTIFICATION_BY_ID: `${BASE_URL}/org/org/getlistnotification/`,
  },
  LESSON: {
    SAVE_LESSON: `${BASE_URL + v2}/users/lessonstatus/save`,
  },
  UPDATE: {
    ACTIVE_RELEASES: `${BASE_URL + v2}/users/app-release`,
  },
};

export { API_URLS };
