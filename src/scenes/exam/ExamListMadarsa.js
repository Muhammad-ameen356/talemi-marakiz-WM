import { HeaderButton, ThreeColInRight } from "components";
import { t } from "i18next";
import { useEffect } from "react";
import { FlatList, TouchableOpacity, SafeAreaView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import _isEmpty from "lodash/isEmpty";
import { sendExamMarks } from "redux/actions";
import { USER_ROLE } from "constants";

const ExamListMadarsa = ({ navigation, route: { params: { tehsilId = null } = {} } }) => {
  const { madarisWithTehsil, madaris } = useSelector(({ masterData }) => masterData);
  const madarisToShow =
    (!_isEmpty(madarisWithTehsil) &&
      madarisWithTehsil.filter((obj) => obj.tehsilId === tehsilId)) ||
    madaris;
  const { examMarksByMadarsaId } = useSelector(({ examMarks }) => examMarks);
  const {
    userTypeId,
    userData: {
      data: { id },
    },
  } = useSelector(({ user }) => user);

  const dispatch = useDispatch();
  const examTexts = [
    { text: `${t("exam_first")}`, isRed: true },
    { text: `${t("exam_second")}`, isRed: true },
    { text: `${t("exam_third")}`, isRed: true },
    { text: `${t("exam_fourth")}`, isRed: true },
    { text: `${t("exam_fifth")}`, isRed: true },
    { text: `${t("exam_sixth")}`, isRed: true },
  ];

  const itemPressHandler = (params) => {
    navigation.navigate("examActivity", params);
  };

  const sendToMarkazHeaderButton = () => (
    <HeaderButton
      text="send_to_markaz"
      onPress={() => {
        dispatch(
          sendExamMarks({
            examMarksByMadarsaId,
            userId: id,
          })
        );
      }}
    />
  );

  useEffect(() => {
    if (userTypeId !== USER_ROLE.MARKIZ_NIGRAN) {
      navigation.setOptions({
        headerRight: sendToMarkazHeaderButton,
      });
    }
  }, [navigation, examMarksByMadarsaId]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={madarisToShow}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const examMarks = examMarksByMadarsaId[item.id];
          const conditionalTexts = [];
          if (examMarks) {
            Object.keys(examMarks).forEach((examNumber) => {
              if (!Number.isNaN(Number(examNumber))) {
                conditionalTexts.push({
                  ...examTexts[examNumber - 1],
                  isRed: !examMarks[examNumber]?.sentToServer,
                });
              }
            });
          }
          return (
            <TouchableOpacity
              onPress={() =>
                itemPressHandler({
                  madarsaName: item.name,
                  madarsaId: item.id,
                  locationName: item.locationName,
                })
              }
            >
              <ThreeColInRight
                item={{
                  ...item,
                  heading: item.name,
                  subHeading: item.locationName,
                  texts: conditionalTexts,
                }}
              />
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default ExamListMadarsa;
