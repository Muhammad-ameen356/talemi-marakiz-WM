import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DrawerOpener } from "components";
import { fontName, USER_ROLE } from "constants";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import {
  ExamActivity,
  ExamListMadarsa,
  TwoMonthAssessment,
  MadarsaVisitForm,
  ExamListTehsil,
  ExamReport,
  ExamReportDetail,
} from "scenes";
import { theme } from "utils";

const ExamStack = createNativeStackNavigator();

const commonOptions = {
  headerTitleAlign: "center",
  animation: "fade_from_bottom",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

const { MARKIZ_NIGRAN } = USER_ROLE;

export const ExamScreensStacks = () => {
  const { t } = useTranslation();
  const { userTypeId } = useSelector(({ user }) => user);

  return (
    <ExamStack.Navigator>
      {userTypeId === MARKIZ_NIGRAN && (
        <ExamStack.Screen
          name="examListTehsil"
          component={ExamListTehsil}
          options={{
            headerLeft: () => DrawerOpener(),
            title: t("exam"),
            headerShadowVisible: false,
            headerBackTitle: "",
            ...commonOptions,
          }}
        />
      )}
      <ExamStack.Screen
        name="examListMadarsa"
        component={ExamListMadarsa}
        options={{
          ...(userTypeId !== MARKIZ_NIGRAN && { headerLeft: () => DrawerOpener() }),
          title: t("exam"),
          headerShadowVisible: false,
          headerBackTitle: "",
          ...commonOptions,
        }}
      />
      <ExamStack.Screen
        name="examActivity"
        component={ExamActivity}
        options={({ route }) => ({
          title: route.params?.title || t("madarsa"),
          ...commonOptions,
          headerShadowVisible: false,
        })}
      />
      <ExamStack.Screen
        name="twoMonthAssessment"
        component={TwoMonthAssessment}
        options={{
          title: t("exam"),
          ...commonOptions,
          headerShadowVisible: false,
        }}
      />
      <ExamStack.Screen
        name="madarsaVisitForm"
        component={MadarsaVisitForm}
        options={{
          title: t("madarsa"),
          ...commonOptions,
          headerBackTitle: "",
          headerShadowVisible: false,
        }}
      />
      <ExamStack.Screen
        name="examReport"
        component={ExamReport}
        options={{
          title: t("exam_report"),
          headerShadowVisible: false,
          headerBackTitle: "",
          ...commonOptions,
        }}
      />
      <ExamStack.Screen
        name="ExamReportDetail"
        component={ExamReportDetail}
        options={{
          title: t("exam_report_detail"),
          ...commonOptions,
          headerBackTitle: "",
          headerShadowVisible: false,
        }}
      />
    </ExamStack.Navigator>
  );
};
