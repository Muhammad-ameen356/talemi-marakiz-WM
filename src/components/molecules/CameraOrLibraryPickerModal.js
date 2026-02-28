import { Text } from "components";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { CAMERA } from "constants";
import { cameraOrImageLibraryOpener } from "utils";

const styles = StyleSheet.create({
  modalTextHead: {
    writingDirection: "rtl",
    padding: 6,
  },
  modalText: {
    marginTop: 10,
    writingDirection: "rtl",
    padding: 6,
  },
});

const CameraOrLibraryPickerModal = ({ cameraOrImageLibraryOpenerConfig }) => {
  const { t } = useTranslation();
  return (
    <View>
      <Text style={styles.modalTextHead}>{t("select_action")}</Text>

      <TouchableOpacity
        onPress={() =>
          cameraOrImageLibraryOpener({
            cameraOrImage: CAMERA,
            ...cameraOrImageLibraryOpenerConfig,
          })
        }
      >
        <Text style={styles.modalText}>{t("select_image_camera")}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() =>
          cameraOrImageLibraryOpener({
            ...cameraOrImageLibraryOpenerConfig,
          })
        }
      >
        <Text style={styles.modalText}>{t("select_image_galery")}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CameraOrLibraryPickerModal;
