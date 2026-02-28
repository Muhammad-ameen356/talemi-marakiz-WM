import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";
import { MarakizMapScreen, MarakizChildListViewScreen, MarakizListViewScreen } from "scenes";
import { useTranslation } from "react-i18next";
import { Icon, DrawerOpener } from "components";
import { fontName, USER_ROLE } from "constants";
import { theme } from "utils";

const { MARKIZ_NIGRAN, NIGRAN } = USER_ROLE;
const renderTabBarIcon = (name) => <Icon iconName={`${name}`} />;

const commonOptions = {
  headerTitleAlign: "center",
  animation: "fade_from_bottom",
  headerTitleStyle: { fontFamily: fontName, fontSize: 22 },
  headerTintColor: "#fff",
  headerStyle: { backgroundColor: theme.colors.colorPrimary },
};

const Tab = createBottomTabNavigator();

const TabNavigator = ({ route }) => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      initialRouteName="MarakizChildListViewScreen"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="MarakizChildListViewScreen"
        options={{
          tabBarLabel: t("list_view"),
          tabBarIcon: () => renderTabBarIcon("list"),
        }}
      >
        {(props) => <MarakizChildListViewScreen {...props} route={route} />}
      </Tab.Screen>
      <Tab.Screen
        name="MarakizMapScreen"
        options={{
          tabBarLabel: t("map_view"),
          tabBarIcon: () => renderTabBarIcon("map"),
        }}
      >
        {(props) => <MarakizMapScreen {...props} route={route} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};
const MarkazStack = createNativeStackNavigator();

export const MarkazScreensStacks = () => {
  const { t } = useTranslation();
  const { userTypeId } = useSelector(({ user }) => user);

  return (
    <MarkazStack.Navigator>
      {userTypeId === MARKIZ_NIGRAN && (
        <MarkazStack.Screen
          name="MarakizListViewScreen"
          options={{
            headerShown: true,
            headerLeft: () => DrawerOpener(),
            title: t("markaz"),
            ...commonOptions,
            headerBackTitle: "",
          }}
          component={MarakizListViewScreen}
        />
      )}
      <MarkazStack.Screen
        name="TabNavigator"
        options={{
          headerShown: true,
          title: t("madarsa"),
          ...commonOptions,
          headerBackTitle: "",
          headerLeft: userTypeId === NIGRAN ? () => DrawerOpener() : () => {},
        }}
        component={TabNavigator}
      />
    </MarkazStack.Navigator>
  );
};
