import { useState, useEffect, useId, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { View, ImageBackground, StyleSheet, Text, Linking } from "react-native";
import { imagesForSource, YEAR_FORMAT, isIos, APP_URL, USER_ROLE } from "constants";
import {
  fetchMasterData,
  getExamsByMadarsaIds,
  getUpdates,
  getStudentsByMadarsaId,
} from "redux/actions";
import { Modal, Spinner, Button } from "components";
import { useRoute, useFocusEffect } from "@react-navigation/native";
import { useNetInfo } from "@react-native-community/netinfo";
import moment from "moment";
import { t } from "i18next";
import { isEmpty } from "lodash";
import { spinnerContainer } from "styles/commonStyle";
import { abortAllRequests } from "redux/reducers";
import { version } from "../../../package.json";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    position: "relative",
    flex: 1,
  },
  image: {
    flex: 1,
  },
});

const DashboardScreen = () => {
  const {
    userData,
    userData: { loginDate },
  } = useSelector(({ user }) => user);
  const { isFetchedMasterData, listStudent } = useSelector(({ masterData }) => masterData);
  const { isLoading: globalLoader, showAPICancelButton } = useSelector(({ global }) => global);
  const { appVersion } = useSelector(({ appUpdate }) => appUpdate);

  const [showModal, setShowModal] = useState(false);

  const route = useRoute();
  const dispatch = useDispatch();
  const { isConnected } = useNetInfo();

  const routeName = route?.name;
  const isReFetchingMasterData = routeName === "getData";

  const { madarsaId, userTypeId, id: idFromUserData } = userData.data;

  const abortAllAPICall = () => {
    dispatch(abortAllRequests());
  };

  const handleGetMasterData = () => {
    dispatch(
      fetchMasterData({
        userTypeId,
        madarsaId,
        id: idFromUserData,
        queryParams: loginDate && !isEmpty(listStudent) ? `?date=${loginDate}` : null,
      })
    )
      .unwrap()
      .then(({ data: { allMadaris } }) => {
        const madarisIds = allMadaris?.data.map(({ id }) => id) || madarsaId;
        const date = moment().format(YEAR_FORMAT);
        const queryParams =
          userTypeId === USER_ROLE.TEACHER
            ? `?madarsa-ids=${madarisIds}&limit=6`
            : `?madarsa-ids=${madarisIds}&limit=6&year=${date}`;
        if (madarisIds?.length > 0) {
          dispatch(
            getExamsByMadarsaIds({
              params: queryParams,
            })
          );
        }
        if (userTypeId === USER_ROLE.TEACHER) {
          dispatch(getStudentsByMadarsaId({ url: `/${madarsaId}` }));
        }
      });
  };

  const handleUpdates = () => {
    dispatch(getUpdates({ identifier: isIos ? "MARAKIZ_IOS" : "MARAKIZ_ANDROID" }))
      .unwrap()
      .then((res) => {
        if (res?.length > 0 && res[res.length - 1].appVersion <= version) {
          if (!isFetchedMasterData || isReFetchingMasterData) handleGetMasterData();
        }
      });
  };

  useFocusEffect(
    useCallback(() => {
      // Do something when the screen is focused
      if (isConnected) {
        handleUpdates();
      }
      return () => {
        // Do something when the screen is unfocused Cleanup
      };
    }, [isConnected])
  );

  useEffect(() => {
    const isShowReleaseModal = isConnected && appVersion && appVersion > version;
    if (isShowReleaseModal) {
      setShowModal(true);
    } else if (showModal === true) {
      setShowModal(false);
    }
  }, [isConnected, appVersion]);

  return (
    <View style={styles.imageContainer}>
      <ImageBackground
        resizeMode="stretch"
        source={imagesForSource.dashboardImage}
        style={styles.image}
      />
      {globalLoader && (
        <View style={spinnerContainer.spinnerContainer}>
          <Spinner
            isShowCancelAPIBtn={isFetchedMasterData ? showAPICancelButton : false}
            cancelFunc={abortAllAPICall}
          />
        </View>
      )}
      <Modal showModal={showModal} style={{ borderRadius: 0 }} modalColor="white">
        <View>
          <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: 10 }}>
            {t("please_update_app")}
          </Text>
          <Text>{t("disconnect_internet_to_use_without_update")}</Text>
          <View flexDirection="row" marginTop={50}>
            <Button
              variant="ghost"
              key={useId()}
              textSize="md"
              onPress={() => {
                const url = isIos ? APP_URL.IOS : APP_URL.ANDROID;
                if (url) Linking.openURL(url);
              }}
              buttonColor="transparent"
            >
              {t("update_now")}
            </Button>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DashboardScreen;
