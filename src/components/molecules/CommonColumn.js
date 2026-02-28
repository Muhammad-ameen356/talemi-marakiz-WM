import { Icon, Text } from "components/atoms";
import { StyleSheet, View } from "react-native";
import { theme } from "utils";

const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.black,
  },
  itemMainContainer: {
    flexDirection: "row",
    width: "100%",
  },
  container: {
    justifyContent: "space-around",
    alignItems: "center",
  },
  conText: {
    textAlign: "center",
  },
});

const conditionalRender = ({
  keyItem,
  itemIndex,
  iconName,
  iconFrom,
  iconSize,
  item,
  initialItemColor,
}) => {
  if (keyItem === "index") {
    return <Text>{itemIndex}</Text>;
  }
  if (keyItem === "ICON") {
    return <Icon iconName={iconName} iconFrom={iconFrom} size={iconSize} />;
  }
  if (keyItem === "NAME_WITH_FATHER") {
    return <Text>{`${item.name}  ولد  ${item.fatherName}`}</Text>;
  }
  return <Text style={{ color: initialItemColor }}>{item[keyItem]}</Text>;
};

const CommonColumn = ({
  keys,
  item,
  itemIndex,
  iconName,
  iconFrom,
  iconSize,
  initialItemColor,
}) => (
  <View style={styles.mainContainer}>
    <View style={styles.itemMainContainer}>
      {keys.map((keyItem, index) => (
        <View
          key={`${keyItem + index}`}
          style={[styles.container, { width: `${100 / keys.length}%` }]}
        >
          {conditionalRender({
            keyItem,
            item,
            itemIndex,
            iconName,
            iconFrom,
            iconSize,
            initialItemColor,
          })}
        </View>
      ))}
    </View>
  </View>
);

export default CommonColumn;
