import { fontName } from "constants";
import { StyleSheet } from "react-native";
import { wp } from "utils";

export const styles = StyleSheet.create({
  inputContainer: { marginVertical: wp(1) },
  input: { fontFamily: fontName, padding: wp(2) },
});
