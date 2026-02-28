import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import { useTranslation } from "react-i18next";
import { View, Image, SafeAreaView, I18nManager, Text } from "react-native";
import { imagesForSource, fontName } from "constants";
import { theme, toast, unSubscribeTopicForNotification, whoIsLoggedIn, fbLogs } from "utils";
import { useDispatch, useSelector } from "react-redux";
import { clearAllMasterData, startLoading, stopLoading, userLogout } from "redux/reducers";
import { useAsyncStorage } from "hooks";
import { FallbackScreen, studentsDrawerIcon } from "components";
import { version } from "../../package.json";

I18nManager.forceRTL(true);
const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  const { t } = useTranslation();
  const { userData, isLoading } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const { clearStorage } = useAsyncStorage();
  const userTypeId = userData?.data?.userTypeId;

  const onLogout = async () => {
    dispatch(startLoading());
    try {
      const isClear = await clearStorage();
      if (isClear) {
        dispatch(clearAllMasterData());
        await unSubscribeTopicForNotification(userTypeId);
        // Logout After Cleanup Success
        return dispatch(userLogout());
      }
      throw Error("unable_to_logout");
    } catch (error) {
      dispatch(stopLoading());
      // possible errors may occur on clearing storage. Need to be handled
      return toast.showToast(t(error?.message || "Error"));
    }
  };

  const drawerCrashEventLog = async () => {
    fbLogs("DATA_PROBLEM_FALLBACK_DRAWER", {
      description: "Error while Setting Drawer",
      userData,
      userTypeId,
    });
  };

  const drawerContentList = (props) => (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          height: "30%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image source={imagesForSource.sideMenuImage} style={{ width: "50%", height: 100 }} />
      </View>
      <DrawerContentScrollView>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <DrawerItem
        labelStyle={{ fontFamily: fontName, fontSize: 20 }}
        label={t("logout")}
        onPress={onLogout}
        inactiveTintColor={theme.colors.black}
        style={{ borderTopWidth: 1 }}
        icon={(e) => studentsDrawerIcon(e, { iconName: "sign-out" })}
      />
      <Text
        style={{
          textAlign: "left",
          paddingHorizontal: 20,
          paddingBottom: 10,
          color: theme.colors.black,
          opacity: 0.5,
        }}
      >
        v {version}
      </Text>
    </SafeAreaView>
  );

  return (
    <Drawer.Navigator
      screenOptions={{
        drawerStyle: { width: 250 },
        drawerPosition: "right",
        drawerActiveBackgroundColor: theme.colors.colorPrimary,
        drawerActiveTintColor: theme.colors.white,
        drawerInactiveTintColor: theme.colors.black,
        drawerItemStyle: {},
        drawerLabelStyle: {
          fontFamily: fontName,
          fontSize: 20,
        },
      }}
      drawerContent={drawerContentList}
    >
      {userTypeId ? (
        whoIsLoggedIn(userTypeId, t).map((item, index) => (
          <Drawer.Screen
            key={`${index + item.name}`}
            options={item.options}
            component={item.component}
            name={item.name}
            // {...item}
          />
        ))
      ) : (
        <Drawer.Screen name="Fallback" options={{ headerShown: false }}>
          {() => (
            <FallbackScreen
              onBtnClick={() => {
                drawerCrashEventLog();
                onLogout();
              }}
              text="persist_error"
              btnDisable={isLoading}
            />
          )}
        </Drawer.Screen>
      )}
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
