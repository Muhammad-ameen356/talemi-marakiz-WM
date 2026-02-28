import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen, SplashScreen } from "scenes";
import { DrawerNavigator } from "routes";

const Stack = createNativeStackNavigator();

const RootStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="SplashScreen"
      options={{
        headerShown: false,
        animation: "slide_from_left",
      }}
      component={SplashScreen}
    />
    <Stack.Screen
      name="LoginScreen"
      options={{
        headerShown: false,
        animation: "slide_from_right",
      }}
      component={LoginScreen}
    />
    <Stack.Screen
      name="DashboardScreen"
      options={{
        headerShown: false,
      }}
      component={DrawerNavigator}
    />
  </Stack.Navigator>
);

export default RootStack;
