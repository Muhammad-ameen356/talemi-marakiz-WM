import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DrawerOpener } from "components";
import { fontName } from "constants";
import { useTranslation } from "react-i18next";

import { ExamReportDetail, ExamReport } from "scenes";
import { theme } from "utils";

const ExamReportStack = createNativeStackNavigator();

const commonOptions = {
  headerTitleAlign: "center",
  animation: "fade_from_bottom",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

export const ExamReportScreensStacks = () => {
  const { t } = useTranslation();

  return (
    <ExamReportStack.Navigator>
      <ExamReportStack.Screen
        name="examReport"
        component={ExamReport}
        options={{
          headerLeft: () => DrawerOpener(),
          title: t("exam_report"),
          headerShadowVisible: false,
          headerBackTitle: "",
          ...commonOptions,
        }}
      />
      <ExamReportStack.Screen
        name="ExamReportDetail"
        component={ExamReportDetail}
        options={{
          title: t("exam_report_detail"),
          ...commonOptions,
          headerBackTitle: "",
          headerShadowVisible: false,
        }}
      />
    </ExamReportStack.Navigator>
  );
};
