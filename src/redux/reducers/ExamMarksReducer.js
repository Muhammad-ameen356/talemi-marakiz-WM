import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { t } from "i18next";
import {
  getExamsByMadarsaIds,
  saveExamMarks,
  sendExamMarks,
  manipulateExamReportsData,
} from "redux/actions";
import { toast } from "utils";

const examMarksReducer = createSlice({
  name: "examMarks",
  initialState: {
    loader: false,
    examMarksByMadarsaId: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(saveExamMarks.fulfilled, (state, { payload }) => {
      const { madarsaId, examNumber, students, uniquekeyname } = payload;
      state.loader = false;
      state.examMarksByMadarsaId = {
        ...state.examMarksByMadarsaId,
        [madarsaId]: {
          ...(state.examMarksByMadarsaId[madarsaId] || {}),
          [examNumber]: {
            uniquekeyname,
            ...(state.examMarksByMadarsaId[madarsaId]?.[examNumber] || {}),
            ...students,
            sentToServer: false,
          },
        },
      };
    });

    builder.addCase(sendExamMarks.fulfilled, (state, { payload }) => {
      state.loader = false;
      Object.keys(payload).forEach((madarsaId) => {
        payload[madarsaId].forEach((examNumber) => {
          state.examMarksByMadarsaId[madarsaId] = {
            ...state.examMarksByMadarsaId[madarsaId],
            [examNumber]: {
              ...state.examMarksByMadarsaId[madarsaId][examNumber],
              sentToServer: true,
            },
          };
        });
      });
      toast.showToast(t("exam_saved"));
    });

    builder.addCase(
      getExamsByMadarsaIds.fulfilled,
      (state, { payload: { data, onPrevYearRequest } }) => {
        state.loader = false;
        const arr = Object.keys(data);
        arr.forEach((madarsaId) => {
          state.examMarksByMadarsaId[madarsaId] = {
            ...state.examMarksByMadarsaId[madarsaId],
            ...manipulateExamReportsData(data, madarsaId, onPrevYearRequest),
          };
        });
      }
    );

    builder.addMatcher(
      isAnyOf(getExamsByMadarsaIds.pending, saveExamMarks.pending, sendExamMarks.pending),
      (state) => {
        state.loader = true;
      }
    );

    builder.addMatcher(
      isAnyOf(getExamsByMadarsaIds.rejected, saveExamMarks.rejected, sendExamMarks.rejected),
      (state) => {
        state.loader = false;
      }
    );
  },
});

const { markExamDownloaded } = examMarksReducer.actions;
export { markExamDownloaded };

export default examMarksReducer.reducer;
