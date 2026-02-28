import { HeaderButton, Switch, TabViewHeader, Text } from "components";
import { t } from "i18next";
import _isEmpty from "lodash/isEmpty";
import { useEffect, useRef, useState } from "react";
import { SafeAreaView, View, FlatList, TextInput } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { saveExamMarks } from "redux/actions";
import {
  TAB_HEADINGS_ARR,
  EXAM_STATUS,
  EXAM_STATUS_T,
  EXAM_QUESTION_KEYS,
  EXAM_QUESTION_ALT,
  EXAM_TOTAL_MARKS,
  EXAM_PASSING_MARKS,
} from "__fixtures__";
import { fontName } from "constants";
import { twoMonthAssessmentStyles as styles } from "./style";

const { ABSENT, PASS, FAIL } = EXAM_STATUS;

const TwoMonthAssessment = ({
  navigation,
  route: {
    params: { madarsaId, examNumber, madarsaName = "", title = "" },
  },
}) => {
  const dispatch = useDispatch();
  const data = useSelector(({ masterData }) => {
    if (masterData.listStudent.length > 0) {
      return masterData.listStudent;
    }
    return masterData.allStudents.data;
  });
  const { examMarksByMadarsaId } = useSelector(({ examMarks }) => examMarks);

  const students =
    (data?.length > 0 && data.filter((student) => Number(student.madarsaId) === madarsaId)) || [];
  const [newData, setNewData] = useState();
  const [tabHeadings, setTabHeadings] = useState(TAB_HEADINGS_ARR);
  const [tabId, setTabId] = useState(TAB_HEADINGS_ARR[0].classId);
  const flatListRef = useRef();

  const setTab = (classId) =>
    TAB_HEADINGS_ARR.map((element) =>
      element.classId === classId
        ? { ...element, tabTextColor: "white" }
        : { ...element, tabTextColor: "black" }
    );

  const goToTop = () => {
    flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
  };

  const onTabPress = (item) => {
    setTabHeadings(setTab(item.classId));
    setTabId(item.classId);
    goToTop();
  };

  const handleChangeMarks = ({ questionKey, val, index }) => {
    const studentState = { ...newData[index] };
    const unchangedMarks = Object.values(EXAM_QUESTION_KEYS).filter((key) => questionKey !== key);
    const totalMarks =
      Number(val) + (studentState[unchangedMarks[0]] ?? 0) + (studentState[unchangedMarks[1]] ?? 0);
    const examStatus = (totalMarks && (totalMarks >= EXAM_PASSING_MARKS ? PASS : FAIL)) || ABSENT;
    setNewData((prevData) => {
      const updatedData = [...prevData];
      updatedData[index] = {
        ...updatedData[index],
        [questionKey]: Number(val),
        examStatus,
      };
      return updatedData;
    });
  };

  const handleChangeComments = ({ val, index }) => {
    setNewData((prevData) => {
      const updatedData = [...prevData];
      updatedData[index] = { ...updatedData[index], comments: val };
      return updatedData;
    });
  };

  const onSaveForm = () => {
    if (!_isEmpty(newData)) {
      dispatch(saveExamMarks({ newData, examNumber, madarsaId }));
      navigation.goBack();
    }
  };

  useEffect(() => {
    setNewData(students);
    onTabPress({ classId: "all" });
  }, [data]);

  useEffect(() => {
    const examMarks = JSON.parse(JSON.stringify(examMarksByMadarsaId[madarsaId] || {}));
    delete examMarks.prevYear;
    const studentMarks = examMarks?.[examNumber] || {};
    const updatedStudents = students?.map((student) => ({
      ...student,
      ...(studentMarks[student.id] || {
        comments: "",
        status: ABSENT,
        examType: examNumber,
      }),
      studentId: student.id,
      id: studentMarks[student.id]?.id || null,
    }));
    setNewData(updatedStudents);
  }, [examMarksByMadarsaId]);

  const saveHeaderButton = () => <HeaderButton text="save" onPress={onSaveForm} />;

  useEffect(() => {
    navigation.setOptions({ headerRight: saveHeaderButton });
  }, [navigation, newData]);

  const renderItem = ({ item, index }) => {
    if (!(tabId === TAB_HEADINGS_ARR[0].classId || item.classId === tabId)) {
      return null;
    }
    const examStatus = item?.examStatus;
    const headerText = `${item.name} ${
      (item.fatherName && `${t("son")} ${item.fatherName}`) || ""
    }`;

    return (
      <View style={styles.itemContainer}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemHeaderText}>{index + 1}</Text>
          <Text style={styles.itemHeaderText}>{headerText}</Text>
          <Text style={styles.itemHeaderText}>
            ({t(TAB_HEADINGS_ARR.filter((e) => e.classId === item.classId)[0]?.name)})
          </Text>
        </View>
        <View style={styles.itemSubHeader}>
          <Text style={styles.itemSubHeaderText}>{t(EXAM_STATUS_T[examStatus])}</Text>
          <Switch
            trackColor={{ false: "white", true: "teal" }}
            thumbColor={examStatus !== ABSENT ? "teal" : "white"}
            onValueChange={() => {
              if (examStatus !== ABSENT) {
                setNewData((prevData) => {
                  const updated = [...prevData];
                  updated[index] = {
                    ...updated[index],
                    duaNumbers: null,
                    namazNumbers: null,
                    theoryNumbers: null,
                    examStatus: ABSENT,
                  };
                  return updated;
                });
              }
            }}
            value={examStatus === ABSENT}
          />
        </View>
        {Object.entries({
          quranQaida: item.quranQaida,
          islamicTeachings: item.islamicTeachings,
          islamicKnowledge: item.islamicKnowledge,
        }).map(([key, value]) => {
          const altKey = EXAM_QUESTION_ALT[key];
          return (
            <View style={styles.itemRow}>
              <Text style={styles.itemRowText}>
                {item[altKey] !== undefined ? item[altKey] : value || ""}
              </Text>
              <View style={styles.itemMarks}>
                <TextInput
                  value={item[EXAM_QUESTION_KEYS[key]]?.toString() || ""}
                  backgroundColor="white"
                  keyboardType="numeric"
                  placeholder={t("enter_marks")}
                  inputMode="numeric"
                  style={{
                    textAlign: "center",
                    fontSize: 16,
                    color: "black",
                    fontFamily: fontName,
                    paddingTop: 15,
                  }}
                  onChangeText={(val) => {
                    if (Number(val) <= EXAM_TOTAL_MARKS[key]) {
                      handleChangeMarks({
                        questionKey: EXAM_QUESTION_KEYS[key],
                        val,
                        name: item.name,
                        index,
                      });
                    }
                  }}
                />
              </View>
            </View>
          );
        })}
        <View style={styles.itemRow}>
          <View style={styles.comments}>
            <TextInput
              value={item.comments || ""}
              placeholder={t("enter_comments")}
              onChangeText={(val) => {
                handleChangeComments({ val, name: item.name, index });
              }}
              style={{
                textAlign: "right",
                fontSize: 18,
                color: "black",
                fontFamily: fontName,
                paddingTop: 15,
                paddingBottom: 8,
              }}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TabViewHeader
        textStyles={styles.tabTextStyle}
        onTabClick={onTabPress}
        headingArray={tabHeadings}
      />
      <View style={styles.headerContainer}>
        <Text style={styles.headerContainerText}>{title}</Text>
        <Text style={styles.headerContainerText}>{madarsaName}</Text>
      </View>
      <FlatList
        ref={flatListRef}
        data={newData}
        initialNumToRender={newData?.length && newData.length - 1}
        keyExtractor={(item) => item.studentId}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
};
export default TwoMonthAssessment;
