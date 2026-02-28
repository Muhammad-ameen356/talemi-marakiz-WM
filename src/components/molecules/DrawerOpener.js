import { useNavigation } from "@react-navigation/native";
import { Icon } from "components";
import { TouchableOpacity } from "react-native";
import { theme } from "utils";

const DrawerOpener = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={() => navigation.openDrawer()}>
      <Icon iconName="reorder-three" iconFrom="Ionicons" size={30} color={theme.colors.white} />
    </TouchableOpacity>
  );
};
export default DrawerOpener;
