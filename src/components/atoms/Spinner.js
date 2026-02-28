import { Spinner as NativeBaseSpinner, Modal } from "native-base";
import { PropTypes } from "prop-types";
import { t } from "i18next";
import { fontName } from "constants";
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";
import { theme, wp } from "utils";
import { useSelector } from "react-redux";

const styles = StyleSheet.create({
  modal: {
    backgroundColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 0,
  },
  container: {
    position: "relative",
    flexDirection: "column",
    width: wp(60),
    backgroundColor: theme.colors.colorBasic,
    borderRadius: 10,
    paddingTop: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  cancelBtn: {
    width: "50%",
    height: 40,
    borderRadius: 6,
    backgroundColor: "red",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  cancelBtnText: {
    fontFamily: fontName,
    fontSize: 18,
    color: theme.colors.white,
    textAlign: "center",
  },
  text: {
    textAlign: "center",
    fontFamily: fontName,
    padding: 8,
    fontSize: 28,
  },
});

const Spinner = ({
  color,
  fontSize,
  size,
  loading,
  isShowCancelAPIBtn = false,
  cancelFunc = () => {},
}) => {
  const { progress = {} } = useSelector(({ global }) => global);
  const { progressLoaded = null, progressTotal = null, name = null } = progress;
  const progressPercent =
    (progressLoaded &&
      progressTotal &&
      `\n\u200E ${((Number(progressLoaded) / Number(progressTotal)) * 100).toFixed(2)} %`) ||
    (progressLoaded && `\n\u200E ${progressLoaded} B`) ||
    "";
  const renderText =
    name || progressPercent
      ? `${t("please_wait")}\n${
          (name && `${t(name)} کا ڈیٹا منگوایا جا رہا ہے`) || "ڈیٹا منگوایا جا رہا ہے"
        } ${progressPercent}`
      : `${t("please_wait")}`;
  return (
    <Modal isOpen onClose={() => {}} style={styles.modal}>
      <View elevation={5} style={styles.container}>
        <NativeBaseSpinner display={loading} color={color} size={size} />
        <Text style={[{ fontSize, color }, styles.text]}>{renderText}</Text>

        {isShowCancelAPIBtn && (
          <TouchableOpacity style={styles.cancelBtn} onPress={cancelFunc}>
            <Text style={styles.cancelBtnText}>{t("cancel")}</Text>
          </TouchableOpacity>
        )}
      </View>
    </Modal>
  );
};

Spinner.defaultProps = {
  fontSize: 24,
  size: "lg",
  color: "white",
};

Spinner.propTypes = {
  fontSize: PropTypes.number,
  size: PropTypes.string,
  color: PropTypes.string,
};

export default Spinner;
