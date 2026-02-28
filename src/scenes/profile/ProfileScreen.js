import {
  View,
  Text,
  Image,
  ScrollView,
  Input,
  Modal,
  CameraOrLibraryPickerModal,
  HeaderButton,
} from "components";
import { imagesForSource } from "constants";
import { t } from "i18next";
import { useEffect, useState } from "react";
import { SafeAreaView, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { updateUserStudentProfile } from "redux/actions";
import _isEmpty from "lodash/isEmpty";
import moment from "moment";
import { stat } from "react-native-fs";
import { toast } from "utils";
import { styles } from "./style";

const ProfileScreen = ({ navigation }) => {
  const {
    userTypeId,
    userData: {
      data,
      data: {
        name,
        fatherName,
        nic,
        enic,
        dob,
        madarsa,
        madarsaName,
        madarsaCode,
        nigran,
        createdOn,
        maritalStatus,
        permaddress,
        location,
        image,
      },
    },
  } = useSelector((state) => state.user);
  const [form, setForm] = useState(data);
  const [showModal, setShowModal] = useState(false);
  const [imageUrl, setSetImageUrl] = useState(""); // from image-picker
  const [source, setSource] = useState(imagesForSource.profileImage); // for Image component
  const dispatch = useDispatch();
  const maritalStatusString = maritalStatus === 0 ? t("non_maried") : t("maried");
  const createdOnFormatted = !_isEmpty(createdOn) && moment(createdOn).format("YYYY-MM-DD");

  const handleChange = (value, inputName) => {
    setForm((prevForm) => ({ ...prevForm, [inputName]: value }));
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

  const handleSubmit = async (submitData, img) => {
    let fileStat = null;
    if (!_isEmpty(img)) {
      fileStat = await stat(img);
    }
    if (_isEmpty(img) || fileStat?.size <= 5000000) {
      dispatch(updateUserStudentProfile({ data: submitData, imageUrl: img, entityType: "user" }));
    } else {
      toast.showToast(t("file_size_exceeded"));
    }
  };

  const sendToMarkazHeaderButton = () => (
    <HeaderButton
      text="send_to_markaz"
      textColor="white"
      onPress={() => {
        handleSubmit(form, imageUrl);
      }}
    />
  );

  useEffect(() => {
    navigation.setOptions({
      headerRight: sendToMarkazHeaderButton,
    });
  }, [form, imageUrl]);

  useEffect(() => {
    if (imageUrl) {
      setSource({ uri: imageUrl });
    } else {
      const weburi = image;
      const defaultSource = weburi ? { uri: weburi } : imagesForSource.profileImage;
      setSource(defaultSource);
    }
  }, [imageUrl, image]);

  return (
    <SafeAreaView margin={10}>
      <ScrollView>
        <View marginTop={5} flexDirection="row">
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
                key={source?.uri || "profile-img"}
                source={source}
                style={{ width: 120, height: 120, borderRadius: 100 }}
                alt="Profile Image"
              />
            </TouchableOpacity>
          </View>
          <View style={{ marginHorizontal: 10 }}>
            <View flexDirection="row">
              <View w="30%">
                <Text fontSize="lg" textAlign="left" marginTop={5}>
                  نام :
                </Text>
              </View>
              <View w="70%">
                <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                  {name}
                </Text>
              </View>
            </View>
            <View flexDirection="row">
              <View w="30%">
                <Text fontSize="lg" textAlign="left" marginTop={5}>
                  والد کا نام :
                </Text>
              </View>
              <View w="70%">
                <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                  {fatherName}
                </Text>
              </View>
            </View>
            <View flexDirection="row">
              <View w="30%">
                <Text fontSize="lg" textAlign="left" marginTop={5}>
                  تاریخ پیدائش :
                </Text>
              </View>
              <View w="70%">
                <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                  {dob}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                شناختی کارڈ نمبر :
              </Text>
            </View>
            <View w="55%">
              <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                {nic || enic}
              </Text>
            </View>
          </View>
          {userTypeId === "2" && (
            <>
              <View flexDirection="row">
                <View w="45%">
                  <Text fontSize="lg" textAlign="left" marginTop={5}>
                    مرکز کا نام :
                  </Text>
                </View>
                <View w="55%">
                  <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                    {madarsa || madarsaName}
                  </Text>
                </View>
              </View>
              <View flexDirection="row">
                <View w="45%">
                  <Text fontSize="lg" textAlign="left" marginTop={5}>
                    مرکز نمبر :
                  </Text>
                </View>
                <View w="55%">
                  <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                    {madarsaCode}
                  </Text>
                </View>
              </View>
              <View flexDirection="row">
                <View w="45%">
                  <Text fontSize="lg" textAlign="left" marginTop={5}>
                    نگران :
                  </Text>
                </View>
                <View w="55%">
                  <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                    {nigran}
                  </Text>
                </View>
              </View>
            </>
          )}
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                داخلے کی تاریخ :
              </Text>
            </View>
            <View w="55%">
              <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                {createdOnFormatted}
              </Text>
            </View>
          </View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                علاقہ :
              </Text>
            </View>
            <View w="55%">
              <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                {location}
              </Text>
            </View>
          </View>
          {userTypeId === "2" && (
            <View flexDirection="row">
              <View w="45%">
                <Text fontSize="lg" textAlign="left" marginTop={5}>
                  ازدواجی حیثیت :
                </Text>
              </View>
              <View w="55%">
                <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                  {maritalStatusString}
                </Text>
              </View>
            </View>
          )}
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                مستقل پتہ :
              </Text>
            </View>
            <View w="55%">
              <Text fontSize="lg" color="gray" textAlign="left" marginTop={6}>
                {permaddress}
              </Text>
            </View>
          </View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                عارضی پتہ :
              </Text>
            </View>
            <View w="55%" style={styles.inputContainer}>
              <Input
                placeholder="عارضی پتہ"
                value={form.tempaddress}
                onChangeText={(value) => {
                  handleChange(value, "tempaddress");
                }}
                size="lg"
                mt="auto"
                borderColor="colorBasic"
                style={styles.input}
              />
            </View>
          </View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                رابطہ نمبر 1 :
              </Text>
            </View>
            <View w="55%" style={styles.inputContainer}>
              <Input
                placeholder="رابطہ نمبر 1"
                value={form.contact1}
                onChangeText={(value) => {
                  handleChange(value, "contact1");
                }}
                size="lg"
                mt="auto"
                borderColor="colorBasic"
                style={styles.input}
              />
            </View>
          </View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                رابطہ نمبر 2 :
              </Text>
            </View>
            <View w="55%" style={styles.inputContainer}>
              <Input
                placeholder="رابطہ نمبر 2"
                value={form.contact2}
                onChangeText={(value) => {
                  handleChange(value, "contact2");
                }}
                size="lg"
                mt="auto"
                borderColor="colorBasic"
                style={styles.input}
              />
            </View>
          </View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                رابطہ نمبر 3 :
              </Text>
            </View>
            <View w="55%" style={styles.inputContainer}>
              <Input
                placeholder="رابطہ نمبر 3"
                value={form.contact3}
                onChangeText={(value) => {
                  handleChange(value, "contact3");
                }}
                size="lg"
                mt="auto"
                borderColor="colorBasic"
                style={styles.input}
              />
            </View>
          </View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                ایزی پیسہ اکاؤنٹ نمبر :
              </Text>
            </View>
            <View w="55%" style={styles.inputContainer}>
              <Input
                placeholder="ایزی پیسہ اکاؤنٹ نمبر"
                value={form.emobilenumber}
                onChangeText={(value) => {
                  handleChange(value, "emobilenumber");
                }}
                size="lg"
                mt="auto"
                borderColor="colorBasic"
                style={styles.input}
              />
            </View>
          </View>
          <View flexDirection="row">
            <View w="45%">
              <Text fontSize="lg" textAlign="left" marginTop={5}>
                ایزی پیسہ این آئی سی :
              </Text>
            </View>
            <View w="55%" style={styles.inputContainer}>
              <Input
                placeholder="ایزی پیسہ این آئی سی"
                value={form.enic}
                onChangeText={(value) => {
                  handleChange(value, "enic");
                }}
                size="lg"
                mt="auto"
                borderColor="colorBasic"
                style={styles.input}
              />
            </View>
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
  );
};
export default ProfileScreen;
