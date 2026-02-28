import { createAsyncThunk } from "@reduxjs/toolkit";
import { EXAM_STATUS } from "__fixtures__";
import { DEFINED_ERROR, YEAR_M_D_FORMAT, YEAR_FORMAT, API_URLS } from "constants";
import moment from "moment";
import { CustomErrorClass, fetcher, handleAPIError } from "utils";
import {
  resetAbortControllerInstancesStates,
  registerAbortControllerWithID,
  startLoading,
  stopLoading,
} from "redux/reducers";

const saveExamMarks = createAsyncThunk(
  "exams/saveExamMarks",
  async ({ newData, examNumber, madarsaId }, { rejectWithValue, dispatch }) => {
    const reducerPayload = { students: {}, examNumber, madarsaId };
    newData.forEach((student) => {
      reducerPayload.students[student.studentId] = {
        ...student,
      };
    });
    reducerPayload.uniquekeyname = moment().valueOf();

    try {
      dispatch(startLoading());
      return reducerPayload;
    } catch (err) {
      handleAPIError({ error: err });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

const actionID = "exams/sendExamMarks";

const sendExamMarks = createAsyncThunk(
  actionID,
  async ({ examMarksByMadarsaId, userId }, { rejectWithValue, dispatch }) => {
    const payload = { exams: [] };
    const reducerPayload = {};

    const controller = new AbortController();

    dispatch(registerAbortControllerWithID({ requestId: actionID, controller }));

    Object.keys(examMarksByMadarsaId).forEach((madarsaId) => {
      const madarsaData = examMarksByMadarsaId[madarsaId];
      reducerPayload[madarsaId] = [];
      Object.keys(madarsaData).forEach((examNumber) => {
        if (!Number.isNaN(Number(examNumber)) && !madarsaData[examNumber].sentToServer) {
          reducerPayload[madarsaId].push(examNumber);
          const examData = madarsaData[examNumber];
          const { uniquekeyname } = examData;
          Object.keys(examData).forEach((studentId) => {
            if (!Number.isNaN(Number(studentId))) {
              const {
                id = null,
                duaNumbers,
                theoryNumbers,
                namazNumbers,
                quranQaida,
                islamicKnowledge,
                islamicTeachings,
                name,
                examStatus,
                comments = "",
                examyear,
                examdate,
                userId: originalUserId,
              } = examData[studentId];
              const saveExam = {
                id,
                examtype: examNumber.toString(),
                studentId: Number(studentId),
                madarsaId: Number(madarsaId),
                userId: originalUserId || userId,
                examyear: examyear || moment().format(YEAR_FORMAT),
                examdate: examdate || moment().format(YEAR_M_D_FORMAT),
                duaNumbers: duaNumbers || 0,
                theoryNumbers: theoryNumbers || 0,
                namazNumbers: namazNumbers || 0,
                studentname: name,
                lessonstatusquranoqaida: quranQaida,
                lessonstatusdeniyaat: islamicKnowledge,
                lessonstatustaleemulislam: islamicTeachings,
                uniquekeyname,
                status: examStatus || EXAM_STATUS.ABSENT,
                comments,
                ...(id === null && { createdBy: userId }),
                ...(id !== null && { lastUpdatedBy: userId }),
              };
              payload.exams.push(saveExam);
            }
          });
        }
      });
    });
    const options = {
      method: "POST",
      url: API_URLS.EXAMS.SAVE_EXAMS,
      data: payload,
    };

    try {
      if (payload.exams.length > 0) {
        dispatch(startLoading());
        await fetcher(options, controller);
        return reducerPayload;
      }

      throw new CustomErrorClass("no_new_exam_record");
    } catch (error) {
      handleAPIError({ error });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(resetAbortControllerInstancesStates());
      dispatch(stopLoading());
    }
  }
);

const getExamsByMadarsaIds = createAsyncThunk(
  "exam/getExams",
  async ({ params, onPrevYearRequest = false }, { rejectWithValue, dispatch }) => {
    const options = {
      url: API_URLS.EXAMS.GET_EXAM + params,
    };

    try {
      dispatch(startLoading());
      const data = await fetcher(options);
      return { data, onPrevYearRequest };
    } catch (err) {
      handleAPIError({ error: err });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

const manipulateExamReportsData = (data, madarsaId, onPrevYearRequest) => {
  let studentsResults = {};
  const report = { prevYear: {} };
  Object.keys(data[madarsaId]).forEach((examNumber) => {
    const examData = data[madarsaId][examNumber];
    if (examData.length > 0) {
      studentsResults = {};
      examData.forEach((result) => {
        studentsResults[result.studentId] = result;
        studentsResults[result.studentId].examStatus = result.status;
      });
      const pointer = onPrevYearRequest ? report.prevYear : report;
      pointer[examNumber] = studentsResults;
      pointer[examNumber].sentToServer = true;
      pointer[examNumber].uniquekeyname = data[madarsaId][examNumber][0].uniquekeyname;
    }
  });
  return report;
};

export { saveExamMarks, sendExamMarks, getExamsByMadarsaIds, manipulateExamReportsData };
