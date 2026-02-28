import { isIos } from "constants";
import { Linking, PermissionsAndroid, Alert } from "react-native";
import { request, PERMISSIONS, RESULTS } from "react-native-permissions";

export const cameraPermission = async () => {
  try {
    if (isIos) {
      const granted = await request(PERMISSIONS.IOS.CAMERA);

      if (granted === RESULTS.GRANTED) {
        return true;
      }
      return false;
    }
    const granted = await request(PERMISSIONS.ANDROID.CAMERA, {
      title: "Taleemi Marakiz",
      message: "This feature want to access your camera",
      buttonNeutral: "Ask Me Later",
      buttonNegative: "Cancel",
      buttonPositive: "OK",
    });
    if (granted === RESULTS.GRANTED) {
      return true;
    }
    return false;
  } catch (err) {
    return false;
  }
};

const promptEnableLocation = () => {
  Alert.alert("Location Services Disabled", "Please enable location services to continue.", [
    { text: "Cancel", style: "cancel" },
    {
      text: "Open Settings",
      onPress: () => {
        Linking.openSettings();
      },
    },
  ]);
};

export const locationPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: "Taleemi Marakiz",
        message: "This feature want to access your Location",
        buttonNeutral: "Ask Me Later",
        buttonNegative: "Cancel",
        buttonPositive: "OK",
      }
    );

    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    }
    if (granted === PermissionsAndroid.RESULTS.DENIED) {
      return false;
    }
    if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      promptEnableLocation();
      return false;
    }
    return false;
  } catch (err) {
    return false;
  }
};
