import { Text } from "components/atoms";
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
    width: `${100 / 3}%`,
    justifyContent: "space-around",
    alignItems: "center",
  },
  conText: {
    textAlign: "center",
  },
});

const TwoColInCenter = ({ item, index }) => (
  <View style={styles.mainContainer}>
    <View style={styles.itemMainContainer}>
      <View style={[styles.container]}>
        <Text>{index + 1}</Text>
      </View>
      <View style={[styles.container]}>
        <Text style={styles.conText}>{item.name}</Text>
        <Text style={styles.conText}>{item.locationName}</Text>
      </View>
      <View style={[styles.container, styles.thirdContainer]}>
        <Text>{item.visitCount}</Text>
      </View>
    </View>
  </View>
);

export default TwoColInCenter;
