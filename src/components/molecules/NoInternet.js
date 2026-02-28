import { useNetInfo } from "@react-native-community/netinfo";
import { AlertBox } from "components/atoms";
import { t } from "i18next";

const NoInternet = () => {
  const { isConnected } = useNetInfo();

  return !isConnected && <AlertBox title={t("no_internet_connection_available")} />;
};

export default NoInternet;
