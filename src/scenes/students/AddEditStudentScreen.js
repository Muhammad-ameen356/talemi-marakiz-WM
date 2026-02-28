import {
  View,
  Text,
  Image,
  ScrollView,
  Input,
  CustomHeader,
  MultipleSelect,
  CameraOrLibraryPickerModal,
  Modal,
} from "components";
import _isEmpty from "lodash/isEmpty";
import { CLASS_OPTIONS, SHIFT_OPTIONS, CONDITION_OPTIONS, imagesForSource } from "constants";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { SafeAreaView, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { updateUserStudentProfile } from "redux/actions";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { stat } from "react-native-fs";
import { Dropdown } from "react-native-element-dropdown";
import { toast } from "utils";
import { ACTION_TYPES, INITIAL_STATE, StudentReducer } from "./StudentReducer";
import { addEditStudentScreen } from "./style";

const AddEditStudentScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const dispatcher = useDispatch();
  const {
    userData: {
      data,
      data: { madarsaId, madarsa, id: teacherId },
    },
  } = useSelector((state) => state.user);
  const { student = {} } = route?.params ?? {};
  const [isDOJPickerVisible, setDOJPickerVisible] = useState(false);
  const [isDOBPickerVisible, setDOBPickerVisible] = useState(false);
  const [state, dispatch] = useReducer(StudentReducer, INITIAL_STATE);
  const [showModal, setShowModal] = useState(false);
  const [imageUrl, setSetImageUrl] = useState("");
  const [source, setSource] = useState(imagesForSource.profileImage);
  const handleChange = (value, inputName) => {
    dispatch({
      type: ACTION_TYPES.SET_INPUT,
      payload: {
        [inputName]: value,
      },
    });
  };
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

  const formSubmit = async () => {
    let body = {
      ...state,
      madarsaId,
      ...(student.id && { id: student.id }),
      userTypeId: "4", // 4 for Student.
    };
    const { id, image, ...createNewStudentObjModel } = data;
    const model = !_isEmpty(student) ? student : { ...createNewStudentObjModel, teacherId }; // teacherId included as the id of logged in user
    body = { ...model, ...body };
    let fileStat = null;
    if (!_isEmpty(imageUrl)) {
      fileStat = await stat(imageUrl);
    }
    if (_isEmpty(imageUrl) || fileStat?.size <= 5000000) {
      body.createdOn = moment().format("YYYY-MM-DDTHH:mm:ss.SSSZ");
      dispatcher(updateUserStudentProfile({ data: body, imageUrl, entityType: "student" }))
        .unwrap()
        .then(() => {
          dispatch({
            type: ACTION_TYPES.SET_INPUT,
            payload: body,
          });
        });
      navigation.goBack();
    } else {
      toast.showToast(t("file_size_exceeded"));
    }
  };

  useEffect(() => {
    if (imageUrl) {
      setSource({ uri: imageUrl });
    } else {
      const weburi = student?.image;
      const defaultSource = weburi ? { uri: weburi } : imagesForSource.profileImage;
      setSource(defaultSource);
    }
  }, [imageUrl]);

  useEffect(() => {
    if (!_isEmpty(student)) {
      const payload = { ...state };
      Object.keys(payload).forEach((key) => {
        payload[key] = student[key];
      });
      dispatch({
        type: ACTION_TYPES.SET_INPUT,
        payload,
      });
    }
  }, []);

  return (
    <>
      <CustomHeader
        navigateTo={() => navigation.goBack()}
        headerText={t("add_student")}
        onHeaderButtonClick={formSubmit}
      />
      <SafeAreaView margin={20}>
        <ScrollView marginBottom={20}>
          <View flexDirection="row">
            <View w="35%">
              <TouchableOpacity
                onPress={openModal}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 100,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  key={source.uri || "profile-key"}
                  style={{ width: 120, height: 120, borderRadius: 100 }}
                  source={source}
                  alt="Profile Image"
                />
              </TouchableOpacity>
            </View>
            <View marginLeft={2}>
              <View flexDirection="row">
                <View w="20%">
                  <Text fontSize="lg" color="gray" textAlign="left" marginTop={5}>
                    مرکز نمبر :
                  </Text>
                </View>
                <View w="80%">
                  <Text fontSize="lg" color="gray" textAlign="left" marginTop={5}>
                    {madarsaId}
                  </Text>
                </View>
              </View>
              <View flexDirection="row" marginTop={5}>
                <View w="20%">
                  <Text fontSize="lg" color="gray" textAlign="left">
                    مرکز :
                  </Text>
                </View>
                <View w="80%">
                  <Text fontSize="lg" color="gray" textAlign="left">
                    {madarsa || ""}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                نام :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.name}
                onChangeText={(e) => handleChange(e, "name")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                والد کا نام :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.fatherName}
                onChangeText={(e) => handleChange(e, "fatherName")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                داخلے کی تاریخ :
              </Text>
            </View>
            <View w="60%">
              <DateTimePickerModal
                isVisible={isDOJPickerVisible}
                mode="date"
                onConfirm={(date) => {
                  handleChange(`${moment(date).format("YYYY-MM-DD")}`, "doj");
                  setDOJPickerVisible(false);
                }}
                onCancel={() => setDOJPickerVisible(false)}
                display="inline"
              />
              <TouchableOpacity onPress={() => setDOJPickerVisible(true)}>
                <Text fontSize="lg" style={addEditStudentScreen.dateText}>
                  {state.doj}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                تاریخ پیدائش :
              </Text>
            </View>
            <View w="60%">
              <DateTimePickerModal
                isVisible={isDOBPickerVisible}
                mode="date"
                onConfirm={(date) => {
                  handleChange(`${moment(date).format("YYYY-MM-DD")}`, "dob");
                  setDOBPickerVisible(false);
                }}
                onCancel={() => setDOBPickerVisible(false)}
                display="inline"
              />
              <TouchableOpacity onPress={() => setDOBPickerVisible(true)}>
                <Text fontSize="lg" style={addEditStudentScreen.dateText}>
                  {state.dob}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                والد کا شناختی کارڈ نمبر :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.fathernic}
                onChangeText={(e) => handleChange(e, "fathernic")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                کلاس :
              </Text>
            </View>
            <View w="60%">
              <Dropdown
                data={CLASS_OPTIONS}
                labelField="label"
                valueField="value"
                value={state.classId}
                onChange={(item) => handleChange(item.value, "classId")}
                search
                searchPlaceholder="تلاش کریں"
                placeholder=""
                style={addEditStudentScreen.dropDown}
                selectedTextStyle={{ color: "black", textAlign: "left" }}
                itemTextStyle={{ color: "black", textAlign: "left" }}
                inputSearchStyle={{ textAlign: "right" }}
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                شفٹ :
              </Text>
            </View>
            <View w="60%">
              <MultipleSelect
                name="shiftDropDown"
                data={SHIFT_OPTIONS}
                labelKey="label"
                valueKey="value"
                placeholder=""
                value={_isEmpty(state.shiftId) ? "" : state.shiftId.split(",")}
                onChange={(item) => handleChange(item.toString(), "shiftId")}
                search
                activeColor="#1d9fa3"
                itemTextStyle={{ color: "black", textAlign: "left" }}
                selectedStyle={{ borderWidth: 0, padding: 0 }}
                selectedTextStyle={{ color: "black" }}
                style={addEditStudentScreen.multiSelect}
                inputSearchStyle={{ textAlign: "right" }}
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                مستقل پتہ :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.permaddress}
                onChangeText={(e) => handleChange(e, "permaddress")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                سرپرست کا نام :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.guardianname}
                onChangeText={(e) => handleChange(e, "guardianname")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                سرپرست سے رشتہ :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.guardianrelation}
                onChangeText={(e) => handleChange(e, "guardianrelation")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                سرپرست کا شناختی کارڈ نمبر :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.guardiannic}
                onChangeText={(e) => handleChange(e, "guardiannic")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                سرپرست کا رابطہ نمبر :
              </Text>
            </View>
            <View w="60%">
              <Input
                value={state.gardiannumber}
                onChangeText={(e) => handleChange(e, "gardiannumber")}
                size="lg"
                maxH="35"
                mt="auto"
                borderColor="colorBasic"
              />
            </View>
          </View>
          <View flexDirection="row" marginTop={3}>
            <View w="40%">
              <Text fontSize="lg" color="gray" textAlign="left">
                حالت :
              </Text>
            </View>
            <View w="60%">
              <Dropdown
                name="conditionDropDown"
                data={CONDITION_OPTIONS}
                labelField="label"
                valueField="value"
                value={state.status?.toString()}
                onChange={(item) => handleChange(item.value, "status")}
                placeholder=""
                searchPlaceholder="تلاش کریں"
                search
                style={addEditStudentScreen.dropDown}
                selectedTextStyle={{ color: "black", textAlign: "left" }}
                itemTextStyle={{ color: "black", textAlign: "left" }}
                inputSearchStyle={{ textAlign: "right" }}
              />
            </View>
          </View>
        </ScrollView>
        <Modal
          showModal={showModal}
          setShowModal={setShowModal}
          style={{ borderRadius: 0 }}
          modalColor="white"
        >
          <CameraOrLibraryPickerModal
            cameraOrImageLibraryOpenerConfig={cameraOrImageLibraryOpenerConfig}
          />
        </Modal>
      </SafeAreaView>
    </>
  );
};

export default AddEditStudentScreen;
