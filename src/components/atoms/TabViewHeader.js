import { Stack } from "components";
import { PropTypes } from "prop-types";
import { useTranslation } from "react-i18next";
import { TouchableOpacity, View } from "react-native";
import Text from "./Text";

const TabViewHeader = ({ onTabClick, headingArray }) => {
  const { t } = useTranslation();
  return (
    <Stack backgroundColor="colorPrimary" flexDirection="row" py="1">
      {headingArray.map((item) => (
        <TouchableOpacity
          style={{
            width: `${100 / headingArray.length}%`,
            justifyContent: "center",
            alignItems: "center",
          }}
          key={item.id}
          onPress={() => onTabClick(item)}
        >
          <View>
            <Text style={{ color: item.tabTextColor }}>{t(item.name)}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </Stack>
  );
};
TabViewHeader.defaultProps = {
  headingArray: [],
  onTabClick: () => {},
};
TabViewHeader.propTypes = {
  headingArray: PropTypes.arrayOf(PropTypes.shape({})),
  onTabClick: PropTypes.func,
};
export default TabViewHeader;
