/* eslint-disable no-useless-catch */
import axios from "axios";
import { setProgress } from "redux/reducers";

const fetcher = async (opts, controller = null, dispatch = null) => {
  const abortController = controller || new AbortController();
  try {
    const extraOpts = {};
    if (opts.method?.toLocaleUpperCase() === "GET" && dispatch) {
      const dispatchInterval = 5;
      const dispatchIntervalBytes = 100000;
      let dispatchCounter = 0;
      extraOpts.onDownloadProgress = (axiosProgressEvent) => {
        const target = axiosProgressEvent?.event?.target;
        /* eslint-disable no-underscore-dangle */
        const progressLoaded = target?._response?.length || null;
        /* eslint-enable no-underscore-dangle */
        const progressTotal =
          target?.responseHeaders?.["content-length"] ||
          target?.responseHeaders?.["Content-Length"];

        if (progressLoaded && progressTotal) {
          const percentage = Math.round((progressLoaded / progressTotal) * 100).toFixed(2);
          if (percentage >= dispatchCounter * dispatchInterval) {
            dispatch(setProgress({ progressLoaded, progressTotal, name: opts?.name || null }));
            dispatchCounter += 1;
          }
        } else if (progressLoaded) {
          if (progressLoaded >= dispatchCounter * dispatchIntervalBytes) {
            dispatch(setProgress({ progressLoaded, name: opts?.name || null }));
            dispatchCounter += 1;
          }
        }
      };
    }
    const timeout = setTimeout(() => {
      abortController.abort();
    }, 600000);

    const response = await axios({
      ...opts,
      ...extraOpts,
      signal: abortController?.signal,
    });
    clearTimeout(timeout);

    return response.data;
  } catch (error) {
    if (controller?.signal.aborted) {
      error.message = "data_request_cancelled";
    } else if (abortController?.signal.aborted) {
      error.message = "request_time_out";
    }
    throw error;
  }
};
export default fetcher;
