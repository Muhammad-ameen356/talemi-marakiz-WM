import { theme } from "utils";
import { StyleSheet } from "react-native";
import { fontName } from "constants";

export const madarsaVisitFormStyle = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
    width: 60,
    position: "absolute",
    bottom: 20,
    right: 25,
    height: 60,
    borderRadius: 100,
    backgroundColor: theme.colors.colorPrimary,
  },
  label: {
    writingDirection: "rtl",
    paddingVertical: 5,
    fontSize: 20,
    color: theme.colors.black,
    fontFamily: fontName,
  },
  cancelBtn: {
    width: 20,
    height: 20,
    position: "absolute",
    top: -10,
    right: -10,
    borderRadius: 20,
    backgroundColor: "red",
    zIndex: 300,
    justifyContent: "center",
    alignItems: "center",
  },
});
