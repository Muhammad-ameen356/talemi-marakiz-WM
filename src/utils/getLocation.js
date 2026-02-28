import Geolocation from "react-native-geolocation-service";
import { fbLogs } from "utils";

const resolveWithDefaultLocationOnError = {
  coords: {
    latitude: 1.01, // Default latitude
    longitude: 1.01, // Default longitude
    accuracy: 0, // Optional, you can include other default values
  },
  timestamp: Date.now(), // Optional, a default timestamp
};

export const getLocation = async (isConnected = false, handleStateOnError = () => {}) =>
  new Promise((resolve) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve(position);
      },
      (error) => {
        fbLogs("GET_LOCATION_ERROR", {
          description: "Error while getting location",
          errorMessage: error?.message,
          errorCode: error?.code,
          wasInternetConnected: isConnected,
        });
        handleStateOnError();
        // reject(error);
        resolve(resolveWithDefaultLocationOnError);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        forceRequestLocation: true,
      }
    );
  });
