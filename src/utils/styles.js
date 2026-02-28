import { Dimensions, PixelRatio } from "react-native";

export const wp = (widthPercent) => {
  const screenWidth = Dimensions.get("window").width;

  const elemWidth = typeof widthPercent === "number" ? widthPercent : parseFloat(widthPercent);

  return PixelRatio.roundToNearestPixel((screenWidth * elemWidth) / 100);
};

export const hp = (heightPercent) => {
  const screenHeight = Dimensions.get("window").height;

  const elemHeight = typeof heightPercent === "number" ? heightPercent : parseFloat(heightPercent);

  return PixelRatio.roundToNearestPixel((screenHeight * elemHeight) / 100);
};
