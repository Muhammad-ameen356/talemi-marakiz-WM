import { StyleSheet } from "react-native";
import { theme } from "utils";

export const styles = StyleSheet.create({
  mainContainer: { flex: 1, alignItems: "center" },
  textStyle: {
    width: "100%",
    backgroundColor: theme.colors.colorPrimary,
    textAlign: "center",
    color: "white",
    paddingVertical: 2,
  },
  tabTextStyle: {
    color: "white",
  },
});

export const addBtnStyles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
    width: 70,
    position: "absolute",
    bottom: 20,
    right: 20,
    height: 70,
    borderRadius: 100,
    backgroundColor: theme.colors.colorPrimary,
  },
});
