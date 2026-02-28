import { View, Image, TouchableOpacity } from "react-native";
import { imagesForSource } from "constants";
import { Text } from "components";
import { useTranslation } from "react-i18next";
import { styles } from "./style";

const AttendanceScreen = ({ navigation }) => {
  const { t } = useTranslation();

  const markAttendance = () => {
    navigation.navigate("markAttendance");
  };

  const seeAttendanceReport = () => {
    navigation.navigate("attendanceReport");
  };

  return (
    <View style={styles.mainContainer}>
      <Image source={imagesForSource.classRoomImage} style={styles.image} />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={markAttendance}>
          <Text style={styles.buttonText}>{t("add_attendance")}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={seeAttendanceReport}>
          <Text style={styles.buttonText}>{t("view_attendance_report")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AttendanceScreen;
