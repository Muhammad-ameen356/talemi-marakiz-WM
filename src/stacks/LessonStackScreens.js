import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button, DrawerOpener } from "components";
import { fontName } from "constants";
import { useTranslation } from "react-i18next";
import { AddNewLessonStatusListViewScreen, LessonStatusListViewScreen } from "scenes";
import { theme } from "utils";

const LessonStack = createNativeStackNavigator();

const commonOptions = {
  headerTitleAlign: "center",
  animation: "fade_from_bottom",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

export const LessonStackScreens = () => {
  const { t } = useTranslation();

  const saveButton = () => (
    <Button buttonColor="transparent" textColor="white">
      {t("save")}
    </Button>
  );

  return (
    <LessonStack.Navigator>
      <LessonStack.Screen
        name="LessonStatus"
        component={LessonStatusListViewScreen}
        options={{
          headerLeft: () => DrawerOpener(),
          headerRight: saveButton,
          title: t("add_lesson_status"),
          ...commonOptions,
          headerBackTitle: "",
        }}
      />
      <LessonStack.Screen
        name="AddNewLessonStatusListViewScreen"
        component={AddNewLessonStatusListViewScreen}
        options={{
          title: t("add_lesson_status"),
          ...commonOptions,
          headerShadowVisible: false,
        }}
      />
    </LessonStack.Navigator>
  );
};
