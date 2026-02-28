import { StyleSheet } from "react-native";
import { theme } from "utils";

export const styles = StyleSheet.create({
  mainContainer: { flex: 1, alignItems: "center" },
  textStyle: {
    width: "100%",
    backgroundColor: theme.colors.colorBasic,
    textAlign: "center",
    color: "white",
    paddingVertical: 2,
  },
  tabTextStyle: {
    color: "white",
  },
});

export const studentItemStyle = StyleSheet.create({
  mainContainer: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.colorPrimary,
  },
  itemMainContainer: {
    flexDirection: "row",
    width: "100%",
  },

  container: {
    width: `${100 / 4}%`,
    justifyContent: "space-around",
    alignItems: "center",
    padding: 5,
  },
  conText: {
    textAlign: "center",
  },
  smallFont: {
    fontSize: 18,
  },
});

export const addEditStudentScreen = StyleSheet.create({
  dateText: {
    borderWidth: 1,
    borderRadius: 4,
    borderColor: "#1d9fa3",
    paddingHorizontal: 10,
    paddingTop: 4,
    minHeight: 35,
    textAlign: "left",
  },
  dropDown: {
    borderWidth: 1,
    borderColor: "#1d9fa3",
    borderRadius: 4,
    paddingLeft: 10,
  },
  multiSelect: { borderWidth: 1, borderColor: "#1d9fa3", borderRadius: 4 },
});
