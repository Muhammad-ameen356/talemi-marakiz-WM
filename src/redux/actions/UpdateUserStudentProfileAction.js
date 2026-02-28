import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URLS, DEFINED_ERROR } from "constants";
import { fetcher, handleAPIError, toast } from "utils";
import _isEmpty from "lodash/isEmpty";
import { t } from "i18next";
import { startLoading, stopLoading } from "redux/reducers";

const updateImage = async (imageUrl) => {
  const data = new FormData();
  const imageName = imageUrl.split("-").pop();
  const mimeType = imageName.split(".").pop();
  data.append("file", { uri: imageUrl, type: `image/${mimeType}`, name: imageName });
  try {
    const response = await fetch(API_URLS.SAVE_IMAGE.STUDENT, {
      method: "POST",
      body: data,
      headers: { "Content-Type": "multipart/form-data" },
    });
    const result = await response.json();
    return result;
  } catch (err) {
    toast.showToast(t("error_saving_image"));
    return { error: "Error" };
  }
};

const entityTypes = ["student", "user"];

const updateUserStudentProfile = createAsyncThunk(
  "updateUserStudentProfile",
  async ({ data, imageUrl, entityType }, { rejectWithValue, dispatch }) => {
    data.password = null;
    const options = {
      method: "POST",
      url: API_URLS.STUDENT.ADD_STUDENT,
      data,
    };
    try {
      dispatch(startLoading());
      if (!entityTypes.includes(entityType)) {
        Error("Unrecognized Entity Type");
      }
      if (!_isEmpty(imageUrl)) {
        const {
          data: [{ image }],
        } = await updateImage(imageUrl);
        options.data.image = image;
      } else if (options.data.image) {
        const str = options.data.image;
        const sub = "/image-dir/";
        const indexOfSub = str?.indexOf(sub);
        if (indexOfSub !== -1) {
          options.data.image = str.slice(indexOfSub);
        }
      }
      const result = await fetcher(options);
      result.entityType = entityType;
      return result;
    } catch (err) {
      handleAPIError({ error: err });
      return rejectWithValue(DEFINED_ERROR.MESSAGE);
    } finally {
      dispatch(stopLoading());
    }
  }
);

export { updateUserStudentProfile };
