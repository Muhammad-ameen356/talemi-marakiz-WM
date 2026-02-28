import { CommonColumn, HeaderButton, TableHeader } from "components";
import { useEffect } from "react";
import { View, FlatList, TouchableOpacity, SafeAreaView, Vibration } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { EXAM_TEHSIL_HEADING_ARR, EXAM_TEHSIL_KEYS } from "__fixtures__";
import { getExamsByMadarsaIds, sendExamMarks, visitsSendToMarkaz } from "redux/actions";
import _isEmpty from "lodash/isEmpty";
import { markExamDownloaded, updateFormData } from "redux/reducers";
import { theme, toast } from "utils";
import { t } from "i18next";
import { YEAR_FORMAT, PRESS_BEHAVIOR } from "constants";
import moment from "moment";

const ExamListTehsil = ({ navigation }) => {
  const { examMarksByMadarsaId } = useSelector(({ examMarks }) => examMarks);
  const { madarisWithTehsil } = useSelector(({ masterData }) => masterData);
  const { formData } = useSelector(({ visit }) => visit);
  const { allTehsil } = useSelector(({ masterData }) => masterData);
  const {
    userData: {
      data,
      data: { id },
    },
  } = useSelector(({ user }) => user);

  const dispatch = useDispatch();

  const itemPressHandler = (params, callFrom) => {
    const { index, tehsilId, item: paramItem } = params;

    const madarisIds =
      !_isEmpty(madarisWithTehsil) &&
      madarisWithTehsil.filter((obj) => obj.tehsilId === tehsilId).map((item) => item.id);

    if (allTehsil[index].isExamDownloaded && callFrom === PRESS_BEHAVIOR.DEFAULT) {
      navigation.navigate("examListMadarsa", params);
    } else {
      dispatch(
        getExamsByMadarsaIds({
          params: `?madarsa-ids=${madarisIds}&limit=6&year=${moment().format(YEAR_FORMAT)}`,
        })
      )
        .unwrap()
        .then(() => {
          dispatch(markExamDownloaded({ index }));
          toast.showToast(`${paramItem.value} ${t("exam_data_download")}`);
        });
    }
  };

  const itemLongPressHandler = (params) => {
    itemPressHandler(params, PRESS_BEHAVIOR.LONG);
    Vibration.vibrate(100);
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
        ).unwrap();
        const dataToSend = formData.filter((el) => !el.isSend);
        if (dataToSend.length > 0) {
          dispatch(
            visitsSendToMarkaz({
              formData: dataToSend,
              userData: data,
            })
          )
            .unwrap()
            .then(() => {
              dispatch(updateFormData());
            });
        } else {
          toast.showToast(t("no_new_visit_record"));
        }
      }}
    />
  );

  useEffect(() => {
    navigation.setOptions({
      headerRight: sendToMarkazHeaderButton,
    });
  }, [navigation, examMarksByMadarsaId, formData]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TableHeader headingArray={EXAM_TEHSIL_HEADING_ARR} py="2" />
      <FlatList
        data={allTehsil}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onLongPress={() => itemLongPressHandler({ tehsilId: item.id, item, index })}
            onPress={() =>
              itemPressHandler({ tehsilId: item.id, item, index }, PRESS_BEHAVIOR.DEFAULT)
            }
          >
            <View
              style={{
                backgroundColor: item.isExamDownloaded
                  ? theme.colors.white
                  : theme.colors.colorLowBasic,
              }}
            >
              <CommonColumn
                keys={EXAM_TEHSIL_KEYS}
                iconName="cloud-download"
                iconFrom="MaterialCommunityIcons"
                iconSize={20}
                item={item}
              />
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};
export default ExamListTehsil;
