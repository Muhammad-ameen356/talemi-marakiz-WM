import {
  DashboardScreen,
  MessagesScreen,
  ProfileScreen,
  SalaryScreen,
  SettingsScreen,
} from "scenes";
import { studentsDrawerIcon } from "components";
import {
  AttendanceStackScreens,
  StudentStackScreens,
  LessonStackScreens,
  VisitScreensStacks,
  ExamScreensStacks,
  MarkazScreensStacks,
  ExamReportScreensStacks,
} from "stacks";
import { theme } from "utils";
import { useId } from "react";
import { fontName } from "constants";

const commonHeadStyleOptions = {
  headerTitleAlign: "center",
  animation: "fade_from_bottom",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

const commonDrawerOptions = (t) => {
  const commonDrawerOption = {
    dashboard: {
      id: useId(),
      name: t("app_name"),
      component: DashboardScreen,
      options: {
        ...commonHeadStyleOptions,
        drawerLabel: t("download_data"),
        drawerItemStyle: {
          display: "none",
        },
        lazy: false,
        drawerIcon: (e) =>
          studentsDrawerIcon(e, { iconName: "md-rocket-outline", iconFrom: "Ionicons" }),
      },
    },
    studentsScreen: {
      id: useId(),
      name: "StudentsScreen",
      component: StudentStackScreens,
      options: {
        headerShown: false,
        title: t("students"),
        animation: "slide_from_right",
        drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "persons", iconFrom: "Fontisto" }),
      },
    },
    profileScreen: {
      id: useId(),
      name: "ProfileScreen",
      component: ProfileScreen,
      options: {
        ...commonHeadStyleOptions,
        headerShown: true,
        title: t("profile"),
        drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "person", iconFrom: "Ionicons" }),
      },
    },
    messagesScreen: {
      id: useId(),
      name: "MessagesScreen",
      component: MessagesScreen,
      options: {
        headerShown: true,
        title: t("messages"),
        ...commonHeadStyleOptions,
        drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "envelope" }),
      },
    },
    settingsScreen: {
      id: useId(),
      name: "SettingsScreen",
      component: SettingsScreen,
      options: {
        headerShown: true,
        ...commonHeadStyleOptions,
        title: t("settings"),
        drawerIcon: (e) =>
          studentsDrawerIcon(e, { iconName: "settings-sharp", iconFrom: "Ionicons" }),
      },
    },
    examScreen: {
      id: useId(),
      name: "ExamScreen",
      component: ExamScreensStacks,
      options: {
        headerShown: false,
        title: t("exam"),
        animation: "slide_from_right",
        drawerIcon: (e) =>
          studentsDrawerIcon(e, { iconName: "clipboard-edit", iconFrom: "MaterialCommunityIcons" }),
      },
    },
    markazScreen: {
      id: useId(),
      name: "MarkazScreen",
      component: MarkazScreensStacks,
      options: {
        headerShown: false,
        headerStyle: { backgroundColor: theme.colors.colorPrimary },
        headerTitleStyle: { color: "white" },
        title: t("markaz"),
        animation: "slide_from_right",
        drawerIcon: (e) =>
          studentsDrawerIcon(e, { iconName: "mosque", iconFrom: "MaterialCommunityIcons" }),
      },
    },
  };
  return commonDrawerOption;
};

const SUPER_ADMIN = (t) => [
  {
    id: 1,
    name: t("app_name"),
    component: DashboardScreen,
    options: {
      drawerLabel: t("download_data"),
      animation: "slide_from_right",
      headerTitleAlign: "center",
      headerStyle: {
        backgroundColor: theme.colors.colorPrimary,
      },
      headerTitleStyle: {
        color: "white",
      },
      drawerIcon: (e) =>
        studentsDrawerIcon(e, { iconName: "md-rocket-outline", iconFrom: "Ionicons" }),
    },
  },
  { ...commonDrawerOptions(t).studentsScreen },
  {
    id: 3,
    name: "AttendanceScreen",
    component: AttendanceStackScreens,
    options: {
      headerShown: false,
      title: t("attendance"),
      animation: "slide_from_right",
      drawerIcon: (e) =>
        studentsDrawerIcon(e, { iconName: "md-rocket-outline", iconFrom: "Ionicons" }),
    },
  },
  {
    id: 4,
    name: "LessonStatusListViewScreen",
    component: LessonStackScreens,
    options: {
      headerShown: false,
      title: t("lesson_status"),
      animation: "slide_from_right",
      drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "rocket" }),
    },
  },
  {
    id: 5,
    name: "SalaryScreen",
    component: SalaryScreen,
    options: {
      headerShown: true,
      headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
      title: t("salary"),
      animation: "slide_from_right",
      headerStyle: {
        backgroundColor: theme.colors.colorPrimary,
      },
      drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "credit-card" }),
    },
  },
  { ...commonDrawerOptions(t).profileScreen },
  { ...commonDrawerOptions(t).messagesScreen },
  { ...commonDrawerOptions(t).settingsScreen },
  {
    id: 9,
    name: "VisitScreen",
    component: VisitScreensStacks,
    options: {
      headerShown: false,
      title: t("visits"),
      animation: "slide_from_right",
      drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "rocket" }),
    },
  },
  { ...commonDrawerOptions(t).examScreen },
  { ...commonDrawerOptions(t).markazScreen },
];

// ! Teacher ================================================================

const TEACHER = (t) => [
  { ...commonDrawerOptions(t).dashboard },
  { ...commonDrawerOptions(t).studentsScreen },
  {
    id: 3,
    name: "AttendanceScreen",
    component: AttendanceStackScreens,
    options: {
      headerShown: false,
      title: t("attendance"),
      animation: "slide_from_right",

      drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "calendar-check-o" }),
    },
  },
  {
    id: 4,
    name: "LessonStatusListViewScreen",
    component: LessonStackScreens,
    options: {
      headerShown: false,
      title: t("lesson_status"),
      animation: "slide_from_right",
      drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "book-open", iconFrom: "Feather" }),
    },
  },
  {
    id: 5,
    name: "SalaryScreen",
    component: SalaryScreen,
    options: {
      ...commonHeadStyleOptions,
      headerShown: true,
      title: t("salary"),
      drawerIcon: (e) => studentsDrawerIcon(e, { iconName: "credit-card" }),
    },
  },
  {
    id: 5,
    name: "getData",
    component: DashboardScreen,
    options: {
      title: t("app_name"),
      drawerLabel: t("download_data"),
      ...commonHeadStyleOptions,
      drawerIcon: (e) =>
        studentsDrawerIcon(e, { iconName: "cloud-download", iconFrom: "MaterialCommunityIcons" }),
    },
  },
  { ...commonDrawerOptions(t).profileScreen },
  { ...commonDrawerOptions(t).messagesScreen },
  { ...commonDrawerOptions(t).settingsScreen },
  {
    id: 10,
    name: "examsReportStack",
    component: ExamReportScreensStacks,
    options: {
      headerShown: false,
      title: t("exam_report"),
      animation: "slide_from_right",
      drawerIcon: (e) =>
        studentsDrawerIcon(e, { iconName: "clipboard-edit", iconFrom: "MaterialCommunityIcons" }),
    },
  },
];

// ! Nigran ================================================================

const NIGRAN = (t) => [
  { ...commonDrawerOptions(t).dashboard },
  { ...commonDrawerOptions(t).markazScreen },
  { ...commonDrawerOptions(t).examScreen },
  {
    id: 3,
    name: "getData",
    component: DashboardScreen,
    options: {
      title: t("app_name"),
      drawerLabel: t("download_data"),
      ...commonHeadStyleOptions,
      drawerIcon: (e) =>
        studentsDrawerIcon(e, { iconName: "cloud-download", iconFrom: "MaterialCommunityIcons" }),
    },
  },
  { ...commonDrawerOptions(t).profileScreen },
  { ...commonDrawerOptions(t).messagesScreen },
  { ...commonDrawerOptions(t).settingsScreen },
];

// ! Markiz Nigran ================================================================

const MARKIZ_NIGRAN = (t) => [
  { ...commonDrawerOptions(t).dashboard },
  { ...commonDrawerOptions(t).markazScreen },
  {
    id: 2,
    name: "VisitScreen",
    component: VisitScreensStacks,
    options: {
      headerShown: false,
      title: t("visits"),
      animation: "slide_from_right",
      drawerIcon: (e) =>
        studentsDrawerIcon(e, { iconName: "clipboard-search", iconFrom: "MaterialCommunityIcons" }),
    },
  },
  { ...commonDrawerOptions(t).examScreen },
  {
    id: 4,
    name: "getData",
    component: DashboardScreen,
    options: {
      title: t("app_name"),
      drawerLabel: t("download_data"),
      ...commonHeadStyleOptions,

      drawerIcon: (e) =>
        studentsDrawerIcon(e, {
          iconName: "cloud-download",
          iconFrom: "MaterialCommunityIcons",
        }),
    },
  },
  { ...commonDrawerOptions(t).profileScreen },
  { ...commonDrawerOptions(t).messagesScreen },
  { ...commonDrawerOptions(t).settingsScreen },
];

export { SUPER_ADMIN, MARKIZ_NIGRAN, TEACHER, NIGRAN };
