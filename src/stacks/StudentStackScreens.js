import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DrawerOpener, Icon } from "components";
import { fontName } from "constants";
import { useTranslation } from "react-i18next";
import { AddEditStudentScreen, StudentsScreen } from "scenes";
import { theme } from "utils";
import { TouchableOpacity } from "react-native";

const StudentStack = createNativeStackNavigator();

const commonOptions = {
  headerTitleAlign: "center",
  animation: "slide_from_right",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

export const StudentStackScreens = ({ navigation }) => {
  const { t } = useTranslation();

  const addStudentButtonIcon = () => (
    <TouchableOpacity onPress={() => navigation.navigate("AddEditStudentScreen")}>
      <Icon iconName="plus-circle" />
    </TouchableOpacity>
  );

  return (
    <StudentStack.Navigator>
      <StudentStack.Screen
        name="Students"
        component={StudentsScreen}
        options={{
          headerLeft: () => DrawerOpener(),
          headerRight: addStudentButtonIcon,
          title: t("students"),
          ...commonOptions,
          headerBackTitle: "",
        }}
      />
      <StudentStack.Screen
        name="AddEditStudentScreen"
        component={AddEditStudentScreen}
        options={{
          title: t("add_student"),
          headerShown: false,
        }}
      />
    </StudentStack.Navigator>
  );
};
