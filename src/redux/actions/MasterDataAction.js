import { createAsyncThunk } from "@reduxjs/toolkit";
import { USER_ROLE, API_URLS, YEAR_FORMAT, DEFINED_ERROR } from "constants";
import { CustomErrorClass, fetcher, handleAPIError } from "utils";
import {
  MASTER_DATA_APIS_OPTIONS_NIGRAN,
  MASTER_DATA_APIS_OPTIONS_TEACHER,
  MASTER_DATA_APIS_OPTIONS_MARKAZ_NIGRAN,
} from "__fixtures__";
import moment from "moment";
import {
  startLoading,
  stopLoading,
  registerAbortControllerWithID,
  resetAbortControllerInstancesStates,
  handleProgress,
} from "redux/reducers";
import syncAllTehsil from "database/services/markiz-nigran/allTehsil";
import syncMadarisWithTehsil from "database/services/markiz-nigran/madarisWithTehsil";

const { GET_LESSON_STATUS_BY_MADARSA_ID } = API_URLS.MASTER_DATA_TEACHER;

const { NIGRAN, TEACHER, MARKIZ_NIGRAN } = USER_ROLE;

export const fetchMasterData = createAsyncThunk(
  "masterData",
  async (
    { userTypeId, madarsaId, id, queryParams = null },
    { rejectWithValue, dispatch, extra }
  ) => {
    const database = extra.database;
    const requestId = `fetchMasterData-${Date.now()}`;

    let options = [];

    if (userTypeId === NIGRAN) {
      options = MASTER_DATA_APIS_OPTIONS_NIGRAN({ id });
    } else if (userTypeId === TEACHER) {
      options = MASTER_DATA_APIS_OPTIONS_TEACHER({ madarsaId, id });
    } else if (userTypeId === MARKIZ_NIGRAN) {
      options = MASTER_DATA_APIS_OPTIONS_MARKAZ_NIGRAN({ id, queryParams });
    }

    try {
      dispatch(startLoading());

      const fetchedData = await Promise.all(
        options.map(async (option, index) => {
          const controller = new AbortController();
          const individualRequestId = `${requestId}-${index}`;
          dispatch(registerAbortControllerWithID({ requestId: individualRequestId, controller }));

          const result = await fetcher(
            {
              ...option,
              method: "GET",
            },
            controller,
            dispatch
          );
          return [option.dataName, result];
        })
      );

      const data = Object.fromEntries(fetchedData);

      const madarisWithTehsilData = data.madarisWithTehsil.data || [];
      const allTehsil = data.allTehsil.data || [];

      // 🔥 SAVE TO DATABASE HERE
      await syncMadarisWithTehsil(madarisWithTehsilData);
      await syncAllTehsil(allTehsil);

      return { data, userTypeId };
    } catch (error) {
      console.log(error?.stack, "error");
      handleAPIError({ error });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(resetAbortControllerInstancesStates());
      dispatch(stopLoading());
      dispatch(handleProgress());
    }
  }
);

export const updateLessonStatus = createAsyncThunk(
  "masterData/updateLessonStatus",
  async ({ madarsaId }, { rejectWithValue, dispatch }) => {
    try {
      dispatch(startLoading());
      const queryParams = `${madarsaId}?year=${moment().format(YEAR_FORMAT)}`;
      const options = {
        url: GET_LESSON_STATUS_BY_MADARSA_ID + queryParams,
        dataName: "lessonStatus",
      };
      const result = await fetcher(options);
      if (result.data) return result;

      throw new CustomErrorClass("Error Getting Lessons");
    } catch (error) {
      handleAPIError({ error });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);
