import { t } from "i18next";
import { CustomErrorClass } from "./customErrorClass";
import toast from "./toast";

export const handleAPIError = ({ error = null, customError = null }) => {
  if (customError) {
    toast.showToast(t(customError));
    return;
  }
  if (error instanceof CustomErrorClass) {
    toast.showToast(t(error?.message));
    return;
  }
  if (error?.message === "Network Error") {
    // Handle network errors
    toast.showToast(t("no_internet_connection_available"));
  } else if (error?.code === "ERR_CANCELED") {
    // Handle API abort errors
    toast.showToast(t("data_request_cancelled"));
  } else if (error?.response) {
    // Handle API response errors
    const { status, data } = error.response;
    if (status === 401) {
      toast.showToast(t("unauthorized"));
    } else if (status === 404) {
      toast.showToast(data?.message || "API Not Found");
    } else {
      toast.showToast(data?.message || "Something went wrong.");
    }
  } else {
    toast.showToast("An unexpected error occurred");
  }
};
