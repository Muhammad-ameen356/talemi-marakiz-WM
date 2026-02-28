import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button, DrawerOpener } from "components";
import { fontName } from "constants";
import { useTranslation } from "react-i18next";
import { AttendanceReport, AttendanceScreen, MarkAttendance } from "scenes";
import { theme } from "utils";

const AttendanceStack = createNativeStackNavigator();

const commonOptions = {
  headerTitleAlign: "center",
  animation: "slide_from_right",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

export const AttendanceStackScreens = () => {
  const { t } = useTranslation();

  const saveButton = () => (
    <Button buttonColor="transparent" textColor={theme.colors.white} onPress={() => {}}>
      {t("save")}
    </Button>
  );

  return (
    <AttendanceStack.Navigator>
      <AttendanceStack.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{
          headerLeft: () => DrawerOpener(),
          title: t("attendance"),
          ...commonOptions,
          headerBackTitle: "",
        }}
      />
      <AttendanceStack.Screen
        name="markAttendance"
        component={MarkAttendance}
        options={{
          title: t("add_attendance"),
          ...commonOptions,
          headerShadowVisible: false,
        }}
      />
      <AttendanceStack.Screen
        name="attendanceReport"
        component={AttendanceReport}
        options={{
          title: t("attendance_report"),
          headerRight: saveButton,
          ...commonOptions,
          headerShadowVisible: false,
        }}
      />
    </AttendanceStack.Navigator>
  );
};
