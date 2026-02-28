/* eslint-disable no-useless-catch */
import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URLS, DEFINED_ERROR } from "constants";
import { t } from "i18next";
import { fetcher, handleAPIError, toast } from "utils";
import { isObject } from "lodash";
import {
  registerAbortControllerWithID,
  resetAbortControllerInstancesStates,
  startLoading,
  stopLoading,
} from "redux/reducers";

// Store abort controllers globally for cancellation
let abortController = null;

const sendImageToServer = async (imageUrls, dispatch) => {
  const data = new FormData();
  imageUrls.forEach((imageUrl) => {
    const imageName = imageUrl.split("-").pop();
    const mimeType = imageName.split(".").pop();
    data.append("file", { uri: imageUrl, type: `image/${mimeType}`, name: imageName });
  });

  try {
    const timeout = setTimeout(() => {
      if (abortController) {
        abortController.abort();
        dispatch(resetAbortControllerInstancesStates());
      }
    }, 120000);
    const response = await fetch(API_URLS.SAVE_IMAGE.FEEDBACK, {
      method: "POST",
      body: data,
      headers: { "Content-Type": "multipart/form-data" },
      signal: abortController?.signal,
    });
    clearTimeout(timeout);
    const result = await response.json();
    return result.data;
  } catch (error) {
    throw error;
  }
};

const readyPayloadArray = { answers: [] };
const keysToExclude = [
  "date",
  "timeStamp",
  "teacherName",
  "madarsaData",
  "latitude",
  "longitude",
  "examNumber",
  "madarsaId",
  "uniquekeyname",
];

const createPayload = async ({ formData, userData, dispatch }) => {
  const promises = formData?.map(async (item) =>
    Promise.all(
      Object.entries(item).map(async ([key, value]) => {
        if (!keysToExclude.includes(key)) {
          const feedbackMedias = [];
          let answer = "";
          if (isObject(value)) {
            if (value?.type === "media" && value?.values.length > 0) {
              const res = await sendImageToServer(value.values, dispatch);
              if (res?.length > 0) {
                res.forEach((obj) => {
                  feedbackMedias.push({ media: obj.image });
                });
              }
            } else {
              answer = value?.labelAndValue;
            }
          } else if (value === false) {
            answer = "";
          } else {
            answer = value;
          }
          const timeStamp = item?.timeStamp?.toString();
          const madarsaId = item?.madarsaData?.id?.toString() || item?.madarsaId;
          const visitDate = item?.date;
          const latitude = item?.latitude.toString();
          const longitude = item?.longitude.toString();
          const uniquekeyname = item?.uniquekeyname.toString();

          return readyPayloadArray?.answers.push({
            questionId: key,
            visitDateTime: timeStamp,
            uniquekeystamp: uniquekeyname,
            answer,
            visitDate,
            madarsaId,
            userId: `${userData.id}`,
            status: userData.status,
            latitude,
            longitude,
            feedbackMedias,
          });
        }
        return null;
      })
    )
  );
  await Promise.all(promises);
  return true;
};

const actionID = "visitsSendToMarkaz/post";

const visitsSendToMarkaz = createAsyncThunk(
  actionID,
  async ({ formData, userData, userData: { userTypeId } }, { rejectWithValue, dispatch }) => {
    // Create a new AbortController instance
    abortController = new AbortController();
    dispatch(registerAbortControllerWithID({ requestId: actionID, controller: abortController }));

    try {
      dispatch(startLoading());
      await createPayload({ formData, userData, dispatch });
      const options = {
        method: "POST",
        url: API_URLS.VISIT.VISIT_SEND_TO_MARKAZ[userTypeId],
        data: readyPayloadArray,
      };
      const data = await fetcher(options, abortController);
      toast.showToast(t("images_saved"));
      return data;
    } catch (error) {
      handleAPIError({ error });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(resetAbortControllerInstancesStates());
      dispatch(stopLoading());
    }
  }
);

export { visitsSendToMarkaz };
