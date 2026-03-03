import { CommonColumn, HeaderButton, TableHeader } from "components";
import { useEffect, useState } from "react";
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
import { observeAllTehsil, updateExamDownloaded } from "database/services/markiz-nigran/allTehsil";
import { getAllMadarisWithTehsilData } from "database/services/markiz-nigran/madarisWithTehsil";

const ExamListTehsil = ({ navigation }) => {
  const { examMarksByMadarsaId } = useSelector(({ examMarks }) => examMarks);
  // const { madarisWithTehsil } = useSelector(({ masterData }) => masterData);
  const { formData } = useSelector(({ visit }) => visit);
  const { allTehsil: reducerAllTehsil } = useSelector(({ masterData }) => masterData);
  const [allTehsil, setAllTehsil] = useState([]);
  const [madarisWithTehsil, setAllMadarisWithTehsil] = useState([]);

  const {
    userData: {
      data,
      data: { id },
    },
  } = useSelector(({ user }) => user);

  const tehsilWithCounts = allTehsil.map((t) => ({
    id: t.serverId,
    createdBy: t.createdBy,
    createdOn: t.createdOn,
    lastUpdatedBy: t.lastUpdatedBy,
    lastUpdatedOn: t.lastUpdatedOn,
    locationMappingDataId: t.locationMappingDataId,
    locationMappingId: t.locationMappingId,
    status: t.status,
    value: t.value,
    valueEng: t.valueEng,
    isExamDownloaded: t.isExamDownloaded,
    madaris_count: madarisWithTehsil.filter((m) => m.tehsilId === t.serverId).length,
  }));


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
        .then(async () => {
          dispatch(markExamDownloaded({ index }));
          await updateExamDownloaded(tehsilId);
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
    const subscription = observeAllTehsil().subscribe((records) => {
      setAllTehsil(records);
    });

    async function fetchMadarisWithTehsil() {
      try {
        const data = await getAllMadarisWithTehsilData(); // call your fetch function
        setAllMadarisWithTehsil(data); // store in state
      } catch (error) {
        console.error("Error fetching madaris with tehsils:", error);
      } finally {
      }
    }

    fetchMadarisWithTehsil(); // call it once when component mounts

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    navigation.setOptions({
      headerRight: sendToMarkazHeaderButton,
    });
  }, [navigation, examMarksByMadarsaId, formData]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TableHeader headingArray={EXAM_TEHSIL_HEADING_ARR} py="2" />
      <FlatList
        data={tehsilWithCounts}
        keyExtractor={(item) => item.id.toString()}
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
