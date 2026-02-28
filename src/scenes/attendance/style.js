import { isAndroid } from "constants";
import { StyleSheet } from "react-native";
import { theme } from "utils";

export const styles = StyleSheet.create({
  mainContainer: { flex: 1, alignItems: "center" },
  image: { width: "60%", height: "25%", resizeMode: "contain", marginTop: 20 },
  buttonContainer: {
    width: "80%",
    marginTop: 20,
  },
  button: {
    backgroundColor: theme.colors.grayLow,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    paddingVertical: 8,
  },
});

export const markAttendance = StyleSheet.create({
  innerContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "50%",
    padding: 8,
  },
  mainContainer: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
  },
  select: {
    border: 1,
    borderWidth: 2,
    borderColor: "white",
  },
  timePicker: {
    borderWidth: 1,
    width: "80%",
    borderColor: theme.colors.colorBasic,
    paddingRight: 6,
  },
  dateInput: {
    width: "80%",
    borderWidth: 1,
    padding: isAndroid ? 3 : 6,
    borderColor: theme.colors.colorBasic,
    color: "black",
    textAlign: "right",
  },
  alignRight: {
    textAlign: "left",
    marginLeft: 5,
  },
  tabTextStyle: {
    color: "white",
  },
});

export const attendanceReportStyle = StyleSheet.create({
  mainContainer: {},
  headingMainContainer: {
    flexDirection: "row",
  },
  headingItem: {
    backgroundColor: theme.colors.colorPrimary,
    padding: 4,
    borderWidth: 1,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
});

export const attendanceReportTable = StyleSheet.create({
  mainContainer: {
    width: "100%",
    height: 200,
    flexDirection: "row",
    marginTop: 8,
  },

  // Common column for all main column
  commonCol: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.colorBasic,
  },
  col1: {
    width: "9.5%",
  },
  col2: {
    width: "14.5%",
  },
  col3: {
    width: "16.5%",
  },
  col4: {
    width: "21.5%",
  },
  col5: {
    width: "9.5%",
  },
  col6: {
    width: "9.5%",
  },
  col7: {
    width: "9.5%",
  },
  col8: {
    width: "9.5%",
  },

  // ------------

  // Col3 Section styling
  col3Sec1: {
    height: "33.3%",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col3Sec2: {
    height: "33.3%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col3Sec3: {
    height: "33.3%",
  },

  // Common column for all main Col3 Section
  commonCol3Sec: {
    justifyContent: "center",
    alignItems: "flex-start",
    width: "100%",
    padding: 4,
  },

  // ------------------

  // Col8 Section styling
  col8Sec1: {
    height: "33.3%",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col8Sec2: {
    height: "33.3%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col8Sec3: {
    height: "33.3%",
  },

  // Common column for all main Col8 Section
  commonCol8Sec: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },

  // ------------------

  // Col7 Section styling
  col7Sec1: {
    height: "33.3%",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col7Sec2: {
    height: "33.3%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col7Sec3: {
    height: "33.3%",
  },

  // Common column for all main Col7 Section
  commonCol7Sec: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },

  // ------------------

  // Col6 Section styling
  col6Sec1: {
    height: "33.3%",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col6Sec2: {
    height: "33.3%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col6Sec3: {
    height: "33.3%",
  },

  // Common column for all main Col6 Section
  commonCol6Sec: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },

  // ------------------

  // Col5 Section styling
  col5Sec1: {
    height: "33.3%",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col5Sec2: {
    height: "33.3%",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col5Sec3: {
    height: "33.3%",
  },

  // Common column for all main Col5 Section
  commonCol5Sec: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },

  col5innerSec1: {
    width: "100%",
    height: "50%",
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.colorBasic,
  },
  col5innerSec2: {
    width: "100%",
    height: "50%",
    justifyContent: "center",
    alignItems: "center",
  },
});
