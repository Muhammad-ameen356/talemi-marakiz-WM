import { useId, useState } from "react";
import { View, ListView, Modal, Text, Button } from "components";
import { useTranslation } from "react-i18next";
import { wp } from "utils";
import { useSelector, useDispatch } from "react-redux";
import { sendAcknowledgement } from "redux/actions";
import { styles } from "./style";

const MessagesScreen = () => {
  const { notifications: data, user: userData } = useSelector((state) => ({
    notifications: state.masterData.notifications.data,
    user: state.user.userData,
  }));

  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalData, setModalData] = useState({});
  const buttonsData = [{ buttonText: t("okay") }];

  const showModal = (item) => {
    setModalData(item);
    setIsModalVisible(true);
  };

  const sendAcknowledgementOfSeen = ({ messageid }) => {
    dispatch(sendAcknowledgement({ notificationid: messageid, userid: userData.data.id }));
    setIsModalVisible(false);
  };

  return (
    <View>
      <Modal showModal={isModalVisible} setShowModal={setIsModalVisible} modalColor="white">
        <Text style={styles.textStyle}>{modalData?.sentdate}</Text>
        <Text style={styles.textStyle}>{modalData?.sendername}</Text>
        <Text style={styles.textStyle}>{modalData?.message}</Text>
        <Text style={styles.textStyle}>{modalData?.text}</Text>

        <View flexDirection="row" marginTop="10" justifyContent="center">
          {buttonsData.map((item) => (
            <Button
              key={useId()}
              size="xs"
              textSize="sm"
              onPress={() => sendAcknowledgementOfSeen(modalData)}
              buttonColor="colorLowBasic"
              textBold={false}
              style={{ width: wp(30) }}
            >
              {item.buttonText}
            </Button>
          ))}
        </View>
      </Modal>
      <ListView
        data={data?.slice(0, 20)}
        uniqueKey="messageid"
        keys={["sendername", "message"]}
        w="50%"
        textProps={{ fontSize: "md", color: "gray" }}
        columnStyles={styles.colStyle}
        onPress={(item) => showModal(item)}
      />
    </View>
  );
};

export default MessagesScreen;
