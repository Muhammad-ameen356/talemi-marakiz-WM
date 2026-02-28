import { imagesForSource } from "constants";

export const VISIT_HEADING_ARR = ["number", "madarsa", "visits"];

export const SCHOOL_HEADING_ARR = ["number", "date", "teacher"];

/* eslint-disable quotes */
export const VISIT_DISCLAIMER_BULLET_LISTS = {
  permission_error: {
    header: `\u200F"Please Enable Location" یا\n\u200F "Permission Not Granted" یا\n\u200F "No Location Provider Available" کے ایرر پر درج ذیل نکات پر عمل کریں`,
    list: [
      `\u200FGPS کو کھول لیں`,
      "ایپ کی سیٹنگ میں جا کر GPS کی ایجازت دیجیے",
      "ایپ کو بند کر دیں اور دوبارہ کھولیں ",
    ],
  },
  timeout_error: {
    header: `\u200F"Location Request Timeout" کے ایرر پر درج ذیل نکات پر عمل کریں`,
    list: [
      `\u200FGPS کو کھول لیں`,
      `\u200F"Google Maps" کھولیں اور جب تک آپ کی لوکیشن نہیں آ جاتی تب تک چالو کرنے کی کوشش جاری رکھیں۔\n\u200F "Google Maps"کی درج ذیل انتباہ پر "Calibration" کی ہدایات پر عمل کریں۔`,
      "ممکن ہو سکتا ہے کے لوکیشن درست نہیں آئے۔ اس صورت پر کھلے آسمان کے نیچے کھڑے ہوکر درج بالہ نکات پر عمل کی کوشش کریں",
      "جب لوکیشن آجائے تب ایپ کو پھر کھولیں",
      "اگر اب بھی مسلہ آئے تو انٹرنیت کھول کر پھر نکات پر عمل کریں",
    ],
    imagesAfterIndex: {
      1: [imagesForSource.locationAccuracyLowImage],
    },
  },
};
/* eslint-enable quotes */
