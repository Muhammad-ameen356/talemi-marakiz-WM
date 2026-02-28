import { Spinner } from "components/atoms";
import { fontName } from "constants";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { theme } from "utils";

const styles = StyleSheet.create({
  fallbackContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.white,
    padding: 20,
  },
  fallbackText: {
    fontFamily: fontName,
    fontSize: 24,
    color: theme.colors.black,
    marginBottom: 20,
    textAlign: "center",
  },
  logoutButton: {
    borderRadius: 10,
    width: "40%",
    height: 50,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutButtonText: {
    fontFamily: fontName,
    fontSize: 18,
    color: theme.colors.white,
    textAlign: "center",
  },
});

const FallbackScreen = ({ onBtnClick = () => {}, text = "", btnDisable = false }) => {
  const { t } = useTranslation();

  return (
    <View style={styles.fallbackContainer}>
      {btnDisable && <Spinner />}
      <Text style={styles.fallbackText}>{t(text)}</Text>
      <TouchableOpacity
        style={[
          styles.logoutButton,
          { backgroundColor: btnDisable ? theme.colors.lightRed : theme.colors.colorBasic },
        ]}
        onPress={onBtnClick}
        disabled={btnDisable}
      >
        <Text style={styles.logoutButtonText}>{t("logout")}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FallbackScreen;
