import "react-native-gesture-handler";
import { Provider } from "react-redux";
import "languages";
import { NavigationContainer } from "@react-navigation/native";
import { theme, notificationListener, foregroundNotificationListener } from "utils";
import { Auth } from "Authentication";
import store from "redux/store";
import { NativeBaseProvider } from "native-base";
import SplashScreen from "react-native-splash-screen";
import { useEffect, useState } from "react";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
import { Loading } from "components";

const persistor = persistStore(store);

const App = () => {
  const [check, setCheck] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setCheck(true);
      SplashScreen.hide();
    }, 1500);
  }, [check]);

  useEffect(() => {
    foregroundNotificationListener();
    notificationListener();
    return foregroundNotificationListener();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={<Loading />} persistor={persistor}>
        <NativeBaseProvider theme={theme}>
          <NavigationContainer>
            <Auth />
          </NavigationContainer>
        </NativeBaseProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;
