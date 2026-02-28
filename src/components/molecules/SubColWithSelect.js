import { DropDown, Icon, Text } from "components/atoms";
import { ATTENDANCE_STATUS_OBJ } from "constants";
import { truncate } from "lodash";
import { StyleSheet, View } from "react-native";
import { theme } from "utils";

const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.colorBasic,
  },
  itemMainContainer: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
  },
  container: {
    width: `${100 / 3}%`,
    justifyContent: "space-around",
    alignItems: "center",
  },
  thirdContainer: {
    justifyContent: "space-around",
    flexDirection: "row",
  },
});

const SubColWithSelect = ({ item, itemId, control, errors, onAttendanceChange }) => (
  <View style={styles.mainContainer}>
    <View style={styles.itemMainContainer}>
      <View style={[styles.container]}>
        <Text>{itemId}</Text>
      </View>
      <View style={[styles.container]}>
        <Text>{truncate(`${item?.name} ولد ${item?.fatherName}`, { length: 30 })}</Text>
      </View>
      <View style={[styles.container, styles.thirdContainer]}>
        <DropDown
          name={item?.name}
          control={control}
          errors={errors}
          data={ATTENDANCE_STATUS_OBJ}
          placeholder={null}
          onChange={(e) => onAttendanceChange({ e, item })}
          containerStyle={{ width: 50 }}
          itemTextStyle={{ textAlign: "center", color: "black" }}
          dropdownStyle={{ borderBottomWidth: 0 }}
          renderRightIcon={() => <Icon iconName="caret-down" size={20} />}
        />
        <Text>{item?.attendanceStatus?.label}</Text>
      </View>
    </View>
  </View>
);

export default SubColWithSelect;
