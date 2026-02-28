import { StyleSheet, View } from "react-native";
import { Text } from "components";
import { theme, wp } from "utils";
import { Icon } from "components/atoms";

const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.colorPrimary,
  },
  itemMainContainer: {
    flexDirection: "row",
    width: "100%",
  },
  twoItemContainer: {
    flexDirection: "row",
    width: "75%",
  },
  idItemContainer: {
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  headingContainer: {
    alignItems: "flex-start",
    paddingHorizontal: 10,
  },
  container: {
    width: `${100 / 3}%`,
    justifyContent: "space-around",
    alignItems: "center",
  },
  conText: {
    textAlign: "center",
  },
  headingText: {
    padding: wp(1),
    fontSize: 26,
  },
  subHeadingText: {
    fontSize: 16,
  },
  textStyle: {
    fontSize: 12,
  },
});

const ThreeColInRight = ({ item }) => (
  <View style={styles.mainContainer}>
    <View style={styles.itemMainContainer}>
      <View style={styles.twoItemContainer}>
        <View style={styles.idItemContainer}>
          <Text style={styles.subHeadingText}>{item.id}</Text>
        </View>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>{item.heading}</Text>
          <Text style={styles.subHeadingText}>{item.subHeading}</Text>
          {item.texts?.map((obj) => (
            <Text style={[{ color: obj.isRed ? "red" : "green" }, styles.textStyle]}>
              {obj.text}
            </Text>
          ))}
        </View>
      </View>
      <View style={[styles.container, styles.thirdContainer]}>
        <Icon iconName="caret-left" size={20} />
      </View>
    </View>
  </View>
);

export default ThreeColInRight;
