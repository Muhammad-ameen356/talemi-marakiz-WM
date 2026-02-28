import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { SafeAreaView, FlatList, TouchableOpacity, View } from "react-native";
import { TableHeader, Icon, HeaderButton, CommonColumn, PermanentAddressHeader } from "components";
import { theme, toast } from "utils";
import { YEAR_M_D_FORMAT } from "constants";
import { LESSON_TABLE_HEADER } from "__fixtures__";
import { lessonStatusSendToMarkaz, updateLessonStatus } from "redux/actions";
import moment from "moment";
import { t } from "i18next";
import { addBtnStyles } from "./style";

const LessonStatusListViewScreen = ({ navigation }) => {
  const { lessonStatus, locations } = useSelector((state) => state.masterData);
  const { payloadArray } = useSelector((state) => state.lesson);
  const {
    userData: {
      data: { locationId, madarsaId },
    },
  } = useSelector((state) => state.user);

  const currentLocationObj = locations.data?.find((item) => item.id === parseInt(locationId, 10));
  const dispatch = useDispatch();
  const momentDate = moment().format(YEAR_M_D_FORMAT);
  const [updatedLesson, setUpdatedLesson] = useState(lessonStatus);

  const addNewItemInDateList = (submittedData) => {
    const newObject = {
      lessonDate: momentDate,
    };

    const index = lessonStatus.findIndex((item) => item.lessonDate === momentDate);

    if (submittedData && index === -1) {
      setUpdatedLesson((prevArray) => [...prevArray, newObject]);
    } else if (index !== -1) {
      setUpdatedLesson(lessonStatus);
    }
  };

  useEffect(() => {
    addNewItemInDateList(payloadArray);
  }, []);

  const onItemPressHandler = ({ screen, params = {} }) => {
    navigation.navigate(screen, params);
  };

  const getDataWithoutRepeatation = (data) => {
    const latestEntries = {};

    // Iterate through the array to retain the last entry for each subject and student
    data.forEach((obj) => {
      const key = `${obj.studentId}-${obj.subject}`;

      // Update the latest entry for the current subject and student
      latestEntries[key] = obj;
    });

    // Convert the latest entries map back to an array
    const filteredData = Object.values(latestEntries);

    return filteredData;
  };

  const handleSubmit = async () => {
    try {
      if (!payloadArray || payloadArray.length === 0) {
        return;
      }

      const payload = getDataWithoutRepeatation(payloadArray);
      await dispatch(lessonStatusSendToMarkaz({ payload })).unwrap();
      await dispatch(
        updateLessonStatus({
          madarsaId,
        })
      ).unwrap();
    } catch (error) {
      toast.showToast(t(error.message || "Error"));
    }
  };

  const saveHeaderButton = () => <HeaderButton text="send_to_markaz" onPress={handleSubmit} />;

  useEffect(() => {
    navigation.setOptions({ headerRight: saveHeaderButton });
  }, [navigation, payloadArray]);

  const groupedByList = () =>
    updatedLesson.filter(
      (currentObj, index, array) =>
        index === array.findIndex((obj) => obj.lessonDate === currentObj.lessonDate)
    );

  const getItemColor = (item) =>
    lessonStatus.some((lesson) => lesson.lessonDate === item.lessonDate);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TableHeader headingArray={LESSON_TABLE_HEADER} />
      <PermanentAddressHeader item={currentLocationObj?.name} />
      <FlatList
        data={groupedByList()}
        keyExtractor={(item, index) => `${item.studentId}${index}`}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() =>
              onItemPressHandler({
                screen: "AddNewLessonStatusListViewScreen",
                params: {
                  date: item.lessonDate,
                },
              })
            }
          >
            <CommonColumn
              keys={["index", "lessonDate", "ICON"]}
              itemIndex={index + 1}
              item={item}
              iconName="angle-left"
              initialItemColor={getItemColor(item) ? theme.colors.colorBasic : "red"}
            />
          </TouchableOpacity>
        )}
      />
      <View>
        <TouchableOpacity
          style={addBtnStyles.container}
          onPress={() =>
            onItemPressHandler({
              screen: "AddNewLessonStatusListViewScreen",
              params: {
                date: momentDate,
              },
            })
          }
        >
          <Icon iconName="plus" size={30} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LessonStatusListViewScreen;
