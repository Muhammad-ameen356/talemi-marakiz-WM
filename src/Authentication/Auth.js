import { NoInternet } from "components";
import { useSelector } from "react-redux";
import { DrawerNavigator, RootStack } from "routes";

const Auth = () => {
  const { isLoggedIn } = useSelector((state) => state.user);

  return (
    <>
      <NoInternet />
      {isLoggedIn ? <DrawerNavigator /> : <RootStack />}
    </>
  );
};

export default Auth;
