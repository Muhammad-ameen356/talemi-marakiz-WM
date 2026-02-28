import { Icon, Text, View, HeaderButton } from "components";
import { fontName, isIos } from "constants";
import { TouchableOpacity } from "react-native";
import { PropTypes } from "prop-types";

const CustomHeader = ({ navigateTo, headerText, onHeaderButtonClick }) => (
  <View backgroundColor="colorPrimary" paddingTop={isIos ? "10" : "0"} flexDirection="row">
    <View w="10%" justifyContent="center">
      <TouchableOpacity onPress={navigateTo}>
        <Icon iconName="arrow-forward" iconFrom="Ionicons" />
      </TouchableOpacity>
    </View>
    <View w="55%" justifyContent="center">
      <Text fontFamily={fontName} fontSize="22" textAlign="center" color="white" marginLeft={50}>
        {headerText}
      </Text>
    </View>
    <View w="35%" padding={2}>
      <HeaderButton text="send_to_markaz" onPress={onHeaderButtonClick} />
    </View>
  </View>
);

CustomHeader.defaultProps = {
  navigateTo: () => {},
  headerText: "",
  onHeaderButtonClick: () => {},
};
CustomHeader.propTypes = {
  navigateTo: PropTypes.func,
  headerText: PropTypes.string,
  onHeaderButtonClick: PropTypes.func,
};

export default CustomHeader;
