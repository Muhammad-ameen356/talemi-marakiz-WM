import {
  CameraOrLibraryPickerModal,
  FormWithLabel,
  HeaderButton,
  Icon,
  Modal,
  Button,
  BulletList,
  Text,
} from "components";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Image, SafeAreaView, ScrollView, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { startLoading, stopLoading, submitFormInReducer } from "redux/reducers";
import moment from "moment";
import { YEAR_M_D_FORMAT, QUESTION_TYPE } from "constants";
import { VISIT_DISCLAIMER_BULLET_LISTS } from "__fixtures__";
import _isEmpty from "lodash/isEmpty";
import { useNetInfo } from "@react-native-community/netinfo";
import { getLocation, hp, locationPermission, theme, toast } from "utils";
import { t } from "i18next";
import { madarsaVisitFormStyle as styles } from "./style";

const ImageList = ({ imageUrls, setImageUrls }) =>
  imageUrls.map((imgUrl, index) => (
    <View
      key={imgUrl}
      style={{
        width: 100,
        height: 100,
        position: "relative",
        marginLeft: 5,
        marginTop: 15,
        marginBottom: 5,
      }}
    >
      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => {
          setImageUrls((prevState) => {
            const newArr = [...prevState];
            newArr.splice(index, 1);
            return newArr;
          });
        }}
      >
        <Icon iconName="close" size={10} color="white" />
      </TouchableOpacity>
      <Image
        source={{
          uri: imgUrl,
        }}
        style={{ width: 100, height: 100 }}
      />
    </View>
  ));

const MadarsaVisitForm = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { isConnected } = useNetInfo();
  const { visitScreenItems, schoolScreenItems, madarsaName, locationName, madarsaId, examNumber } =
    route.params;
  const { nigranVisitQuestions } = useSelector((state) => state.masterData);
  const { examMarksByMadarsaId } = useSelector((state) => state.examMarks);
  const [showModal, setShowModal] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [imageUrl, setSetImageUrl] = useState("");
  const [imageUrls, setImageUrls] = useState([]);
  const date = moment().format(YEAR_M_D_FORMAT);
  const scrollRef = useRef();
  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    mode: "onChange",
    defaultValues: schoolScreenItems,
  });

  const showImgPickerBtn = !!nigranVisitQuestions.find(
    (question) => question?.type === QUESTION_TYPE.MEDIA
  );
  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const cameraOrImageLibraryOpenerConfig = {
    closeModal,
    setSetImageUrl,
  };

  const madarsaVisitFormOptions = nigranVisitQuestions.map((item, index) => {
    const optionsArr =
      item.option && (item.option.includes("،") ? item.option.split("،") : item.option.split(","));
    const optionData =
      optionsArr &&
      optionsArr.map((option, optionInd) => ({
        id: optionInd,
        labelAndValue: option,
      }));
    const isDropDown = !!optionData;
    const isImageArr = item?.type === QUESTION_TYPE.MEDIA ? { type: "media", values: [] } : false;
    const isDynamicInput = item?.type === QUESTION_TYPE.DYNAMIC;
    let component;
    if (isDropDown) {
      component = "DropDown";
    } else if (isImageArr) {
      component = "BlankInput";
    } else if (isDynamicInput) {
      component = "DynamicInput";
    } else {
      component = "";
    }
    const lastValue = getValues(`${item.id}`);
    let defaultValue = (isDropDown && (lastValue || optionData[0])) || isImageArr;
    if (!_isEmpty(schoolScreenItems)) {
      defaultValue = schoolScreenItems[item.id];
    }
    return {
      id: index + 1,
      name: `${item?.id}`,
      control,
      errors,
      component,
      data: optionData,
      defaultValue,
      label: item?.question,
      labelKey: "labelAndValue",
      valueKey: "labelAndValue",
      ...(isDropDown && { itemTextStyle: { paddingLeft: 0 } }),
      type: item.type,
    };
  });

  const timeStamp = new Date().getTime();

  const onSubmit = async (data) => {
    dispatch(startLoading());
    const { uniquekeyname = moment().valueOf() } =
      examMarksByMadarsaId[madarsaId]?.[examNumber] ?? {};
    try {
      if (_isEmpty(data)) {
        throw new Error("no_new_entry");
      }
      if (!_isEmpty(schoolScreenItems)) {
        throw Error("form_cant_update");
      }
      const mediaObjKey = Object.keys(data).find((key) => data[key]?.type === "media");
      if (mediaObjKey) {
        data[mediaObjKey].values = [...(data[mediaObjKey].values || []), ...imageUrls];
      }
      const isLocationPermissionGiven = await locationPermission();
      if (isLocationPermissionGiven) {
        const { coords } = await getLocation(isConnected, () => {
          setShowDisclaimer(true);
        });
        const formPayload = {
          ...data,
          date,
          timeStamp,
          uniquekeyname,
          teacherName: visitScreenItems?.teacherName,
          madarsaData: visitScreenItems,
          madarsaId,
          examNumber,
          latitude: `${coords.latitude}`,
          longitude: `${coords.longitude}`,
        };
        dispatch(submitFormInReducer({ data: formPayload }));
        dispatch(stopLoading());
        return navigation.goBack();
      }
      throw Error("please_enable_location");
    } catch (error) {
      dispatch(stopLoading());
      return toast.showToast(t(error?.message || "Error"));
    }
  };

  const saveHeaderButton = () => <HeaderButton text="save" onPress={handleSubmit(onSubmit)} />;

  const scrollToBottom = () => {
    scrollRef.current.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    const invokeLocation = async () => {
      dispatch(startLoading());
      const isLocationPermissionGiven = await locationPermission();

      if (isLocationPermissionGiven) {
        getLocation(isConnected)
          .then(() => {
            dispatch(stopLoading());
            if (schoolScreenItems) {
              const mediaObj = Object.values(schoolScreenItems).find(
                (value) => value?.type === "media"
              );
              if (mediaObj) {
                setImageUrls((prevState) => [...prevState, ...mediaObj.values]);
              }
            }
          })
          .catch((error) => {
            dispatch(stopLoading());
            toast.showToast(t(error?.message || "Error"));
            setShowDisclaimer(true);
          });
      }
    };
    if (isConnected != null) {
      invokeLocation();
    }
  }, [isConnected]);

  useEffect(() => {
    navigation.setOptions({ headerRight: saveHeaderButton });
  }, [navigation, imageUrls]);

  useEffect(() => {
    if (imageUrl) {
      setImageUrls((prevState) => [...prevState, imageUrl]);
      scrollToBottom();
    }
  }, [imageUrl]);

  return (
    <SafeAreaView>
      <ScrollView ref={scrollRef}>
        <View style={{ paddingHorizontal: 18 }}>
          <View>
            <Text style={styles.label}>تاریخ : {date}</Text>
          </View>
          <View>
            <Text style={styles.label}>مدرسہ : {visitScreenItems?.name || madarsaName}</Text>
          </View>
          <View>
            <Text style={styles.label}>
              علاقہ : {visitScreenItems?.locationName || locationName}
            </Text>
          </View>
        </View>
        <FormWithLabel formInputsData={madarsaVisitFormOptions} />
        <ImageList imageUrls={imageUrls} setImageUrls={setImageUrls} />
      </ScrollView>

      {/* Modal Work For Image Picker */}
      {showImgPickerBtn && (
        <View>
          <TouchableOpacity style={styles.container} onPress={openModal}>
            <Icon iconName="image" size={20} color="white" />
          </TouchableOpacity>
        </View>
      )}
      <Modal
        showModal={showModal}
        setShowModal={setShowModal}
        style={{ borderRadius: 0 }}
        modalColor="white"
        showCloseButton={imageUrls.length >= 3}
      >
        {" "}
        {imageUrls.length < 3 ? (
          <CameraOrLibraryPickerModal
            cameraOrImageLibraryOpenerConfig={cameraOrImageLibraryOpenerConfig}
          />
        ) : (
          <Text style={{ paddingVertical: 10 }}>{t("no_more_than_three_images_allowed")}</Text>
        )}
      </Modal>

      <Modal showModal={showDisclaimer} modalColor="white">
        <ScrollView style={{ height: hp(60) }}>
          <Text style={{ fontSize: 28, paddingTop: 10, marginBottom: 10, textAlign: "center" }}>
            انتباہ
          </Text>
          <Text style={{ fontSize: 16, color: theme.colors.colorBasic }}>
            {VISIT_DISCLAIMER_BULLET_LISTS.permission_error.header}
          </Text>
          <BulletList
            list={VISIT_DISCLAIMER_BULLET_LISTS.permission_error.list}
            styles={{ flexDirection: "row" }}
            textStyles={{ fontSize: 14, alignSelf: "flex-start" }}
          />
          <Text style={{ marginTop: 20, fontSize: 16, color: theme.colors.colorBasic }}>
            {VISIT_DISCLAIMER_BULLET_LISTS.timeout_error.header}
          </Text>
          <BulletList
            list={VISIT_DISCLAIMER_BULLET_LISTS.timeout_error.list}
            imagesAfterIndex={VISIT_DISCLAIMER_BULLET_LISTS.timeout_error.imagesAfterIndex}
            styles={{ flexDirection: "row" }}
            textStyles={{ fontSize: 14, alignSelf: "flex-start" }}
          />

          <View style={{ flexDirection: "row", marginTop: 20, marginBottom: 10 }}>
            <Button
              key={useId()}
              onPress={() => {
                // //? When Location error occurred now don't go back to screen just close the modal
                setShowDisclaimer(false);
                // navigation.goBack();
              }}
              textColor="white"
            >
              {t("okay")}
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </SafeAreaView>
  );
};

export default MadarsaVisitForm;
