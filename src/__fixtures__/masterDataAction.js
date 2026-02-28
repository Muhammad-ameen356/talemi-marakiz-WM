import { API_URLS, YEAR_FORMAT } from "constants";
import moment from "moment";

const {
  GET_ALL_TEHSIL,
  GET_MADARIS_WITH_TEHSIL,
  GET_LIST_ALL_STUDENT,
  GET_MARKAZ_NIGRAN_VISIT_QUESTION,
  GET_NOTIFICATION_BY_ID,
} = API_URLS.MASTER_DATA_MARKAZ_NIGRAN;

const { GET_MADARIS, GET_ALL_STUDENTS, GET_LOCATIONS, GET_NIGRAN_VISIT_QUESTION } =
  API_URLS.MASTER_DATA_NIGRAN;

const { GET_USER_LIST_BY_MADARSA_ID, GET_LESSON_STATUS_BY_MADARSA_ID } =
  API_URLS.MASTER_DATA_TEACHER;

export const MASTER_DATA_APIS_OPTIONS_NIGRAN = ({ id }) => [
  { url: GET_MADARIS + id, dataName: "allMadaris", name: "madaris" },
  { url: GET_NIGRAN_VISIT_QUESTION, dataName: "listQuestion", name: "form_questions" },
  { url: GET_ALL_STUDENTS + id, dataName: "allStudents", name: "students" },
  { url: GET_LOCATIONS, dataName: "locations", name: "location" },
  { url: GET_NOTIFICATION_BY_ID + id, dataName: "notification", name: "notifications" },
];
export const MASTER_DATA_APIS_OPTIONS_TEACHER = ({ madarsaId, id }) => {
  const queryParams = `${madarsaId}?year=${moment().format(YEAR_FORMAT)}`;
  return [
    { url: GET_USER_LIST_BY_MADARSA_ID + madarsaId, dataName: "userList", name: "students" },
    {
      url: GET_LESSON_STATUS_BY_MADARSA_ID + queryParams,
      dataName: "lessonStatus",
      name: "lesson_status",
    },
    { url: GET_LOCATIONS, dataName: "locations", name: "location" },
    { url: GET_NOTIFICATION_BY_ID + id, dataName: "notification", name: "notifications" },
  ];
};
export const MASTER_DATA_APIS_OPTIONS_MARKAZ_NIGRAN = ({ id, queryParams }) => {
  const apiOptions = [
    { url: GET_ALL_TEHSIL, dataName: "allTehsil", name: "tehsil" },
    { url: GET_MADARIS_WITH_TEHSIL, dataName: "madarisWithTehsil", name: "madaris" },
    { url: GET_MARKAZ_NIGRAN_VISIT_QUESTION, dataName: "listQuestion", name: "form_questions" },
    { url: GET_NOTIFICATION_BY_ID + id, dataName: "notification", name: "notifications" },
  ];
  if (queryParams) {
    apiOptions.push({
      url: GET_LIST_ALL_STUDENT + queryParams,
      dataName: "listStudent",
      name: "students",
    });
  } else {
    apiOptions.push({ url: GET_LIST_ALL_STUDENT, dataName: "listStudent", name: "students" });
  }

  return apiOptions;
};
