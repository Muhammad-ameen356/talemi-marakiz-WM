import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DrawerOpener } from "components";
import { fontName } from "constants";
import { useTranslation } from "react-i18next";

import { MadarsaVisitForm, School, Visit } from "scenes";
import { theme } from "utils";

const VisitStack = createNativeStackNavigator();

const commonOptions = {
  headerTitleAlign: "center",
  animation: "fade_from_bottom",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

export const VisitScreensStacks = () => {
  const { t } = useTranslation();

  return (
    <VisitStack.Navigator>
      <VisitStack.Screen
        name="visits"
        component={Visit}
        options={{
          headerLeft: () => DrawerOpener(),
          title: t("visits"),
          headerShadowVisible: false,
          headerBackTitle: "",
          ...commonOptions,
        }}
      />
      <VisitStack.Screen
        name="school"
        component={School}
        options={{
          title: t("madarsa"),
          ...commonOptions,
          headerBackTitle: "",
          headerShadowVisible: false,
        }}
      />
      <VisitStack.Screen
        name="madarsaVisitForm"
        component={MadarsaVisitForm}
        options={{
          title: t("madarsa"),
          ...commonOptions,
          headerBackTitle: "",
          headerShadowVisible: false,
        }}
      />
    </VisitStack.Navigator>
  );
};
