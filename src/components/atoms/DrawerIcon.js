import { theme } from "utils";
import Icon from "./Icon";

const studentsDrawerIcon = ({ focused, size }, { iconName, iconFrom }) => (
  <Icon
    iconFrom={iconFrom}
    iconName={iconName}
    size={size}
    color={focused ? theme.colors.white : theme.colors.black}
  />
);

export default studentsDrawerIcon;
