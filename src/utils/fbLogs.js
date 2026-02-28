import analytics from "@react-native-firebase/analytics";
import moment from "moment";
import { version } from "../../package.json";

export const fbLogs = (name = "LOG", data = {}) => {
  analytics().logEvent(name, {
    id: moment().valueOf() % 1000000,
    appVersion: `${version}`,
    ...data,
  });
};
