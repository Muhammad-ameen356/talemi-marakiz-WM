import { IMAGE_LIBRARY, CAMERA } from "constants";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { cameraPermission } from "./permissions";

export const cameraOrImageLibraryOpener = async ({
  cameraOrImage = IMAGE_LIBRARY,
  closeModal,
  setSetImageUrl,
}) => {
  if (cameraOrImage === CAMERA) {
    const isPermissionGiven = await cameraPermission();

    if (isPermissionGiven) {
      closeModal();
      const result = await launchCamera();
      if (!result.didCancel) {
        setSetImageUrl(result.assets[0].uri);
      }
    }
  } else {
    closeModal();
    const result = await launchImageLibrary({ mediaType: "photo" });
    if (!result.didCancel) {
      setSetImageUrl(result.assets[0].uri);
    }
  }
};
