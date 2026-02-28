import { TouchableOpacity, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { Text } from "components/atoms";

const styles = StyleSheet.create({
  buttonStyle: {
    borderColor: "white",
    borderWidth: 0.5,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 4,
  },
});
const HeaderButton = ({ text, onPress, ...rest }) => {
  const { t } = useTranslation();
  return (
    <TouchableOpacity style={styles.buttonStyle} onPress={onPress} {...rest}>
      <Text style={{ color: "white", textAlign: "center" }}>{t(text)}</Text>
    </TouchableOpacity>
  );
};
export default HeaderButton;
