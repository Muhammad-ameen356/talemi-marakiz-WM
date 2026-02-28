import { useEffect, useId, useReducer } from "react";
import { Button, View, Text, Icon, Box, Modal, Input, FormControl } from "components";
import { Keyboard } from "react-native";
import { useTranslation } from "react-i18next";
import { toast, wp } from "utils";
import { useDispatch, useSelector } from "react-redux";
import { changePassword } from "redux/actions";
import { fontName } from "constants";
import { SettingsReducer, ACTION_TYPES, INITIAL_STATE } from "./SettingsReducer";

const SettingsScreen = () => {
  const [settingsScreenState, dispatcher] = useReducer(SettingsReducer, INITIAL_STATE);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
  const changePasswordUrdu = t("change_password");

  const handleChange = (value, inputName) => {
    dispatcher({
      type: ACTION_TYPES.SET_INPUT,
      payload: {
        [inputName]: value,
      },
    });
  };
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener("keyboardDidShow", () =>
      handleChange(true, "keyboardOpen")
    );
    const keyboardDidHideListener = Keyboard.addListener("keyboardDidHide", () =>
      handleChange(false, "keyboardOpen")
    );
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);
  useEffect(() => {
    handleChange(userData?.data?.token, "token");
  }, [userData]);
  const handleSubmit = () => {
    if (
      settingsScreenState.oldPassword !== "" &&
      settingsScreenState.newPassword !== "" &&
      settingsScreenState.newPassword === settingsScreenState.confirmPassword
    ) {
      const payload = {
        oldPassword: settingsScreenState.oldPassword,
        newPassword: settingsScreenState.newPassword,
        confirmPassword: settingsScreenState.confirmPassword,
      };
      dispatch(changePassword({ payload, token: settingsScreenState.token }))
        .unwrap()
        .then(() => {
          dispatcher({
            type: ACTION_TYPES.SET_INPUT,
            payload: {
              oldPassword: "",
              newPassword: "",
              confirmPassword: "",
            },
          });
        });
    } else if (settingsScreenState.oldPassword === "") {
      toast.showToast(t("enter_old_password"), { backgroundColor: "error.600" });
    } else if (settingsScreenState.newPassword === "") {
      toast.showToast(t("new_password_cannot_be_empty"), { backgroundColor: "error.600" });
    } else toast.showToast(t("passswords_not_same"), { backgroundColor: "error.600" });
    handleChange(false, "isModalVisible");
  };

  const buttonsData = [
    { buttonText: t("change"), onPress: () => handleSubmit() },
    { buttonText: t("cancel"), onPress: () => handleChange(false, "isModalVisible") },
  ];
  const inputFields = [
    {
      id: useId().toString(),
      placeholder: t("current_password"),
      value: settingsScreenState.oldPassword,
      onChangeText: (item) => handleChange(item, "oldPassword"),
    },
    {
      id: useId().toString(),
      placeholder: t("new_password"),
      value: settingsScreenState.newPassword,
      onChangeText: (item) => handleChange(item, "newPassword"),
    },
    {
      id: useId().toString(),
      placeholder: t("confirm_password"),
      value: settingsScreenState.confirmPassword,
      onChangeText: (item) => handleChange(item, "confirmPassword"),
    },
  ];
  return (
    <View margin="3">
      <Modal
        showModal={settingsScreenState.isModalVisible}
        setShowModal={() => handleChange(false, "isModalVisible")}
        style={settingsScreenState.keyboardOpen ? { marginBottom: "auto", marginTop: 100 } : {}}
      >
        <Text textAlign="center" color="white" fontSize="30px">
          {changePasswordUrdu}
        </Text>
        <FormControl>
          {inputFields.map((currentElement) => (
            <Input
              key={currentElement.id}
              backgroundColor="white"
              mt="5"
              borderRadius="0"
              borderWidth="0"
              placeholder={currentElement.placeholder}
              value={currentElement.value}
              onChangeText={currentElement.onChangeText}
              secureTextEntry
              style={{ fontFamily: fontName, paddingTop: wp(3), paddingBottom: wp(1) }}
            />
          ))}
        </FormControl>
        <View flexDirection="row" marginTop="10">
          {buttonsData.map((item) => (
            <Button
              key={useId()}
              size="xs"
              textSize="md"
              onPress={item.onPress}
              buttonColor="colorLowBasic"
              textBold={false}
              style={{ width: wp(30), marginHorizontal: 5 }}
            >
              {item.buttonText}
            </Button>
          ))}
        </View>
      </Modal>
      <Button
        buttonColor="transarent"
        onPress={() => handleChange(true, "isModalVisible")}
        borderColor="colorBasic"
        borderWidth={2}
        paddingTop={3}
      >
        <Box minWidth="100%" flexDirection="row">
          <Box minWidth="95%">
            <Text textAlign="left" fontSize="2xl" color="gray">
              {changePasswordUrdu}
            </Text>
          </Box>
          <Box>
            <Icon iconName="angle-left" />
          </Box>
        </Box>
      </Button>
    </View>
  );
};
export default SettingsScreen;
