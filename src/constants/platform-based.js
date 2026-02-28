import { Platform } from "react-native";

export const fontName = Platform.OS === "ios" ? "Jameel Noori Nastaleeq" : "nooriNastaleeq";

export const isAndroid = Platform.OS === "android";
export const isIos = Platform.OS === "ios";
