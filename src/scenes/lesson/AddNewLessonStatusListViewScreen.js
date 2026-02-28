/* eslint-disable camelcase */
import { useState, useId } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Modal,
  Button,
  TabViewHeader,
  TableHeader,
  FormWithLabel,
  Text,
  CommonColumn,
} from "components";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { SafeAreaView, FlatList, TouchableOpacity, View } from "react-native";
import { wp, toast } from "utils";
import { setPayload, setLessonGiven } from "redux/reducers";
import {
  TAB_HEADINGS_ARR,
  TABLE_HEADINGS,
  LESSON_FORM_FIELDS,
  SUBJECT,
  RUKU_LIST,
  LIST_QUESTION_ARR_ONE,
  LIST_QUESTION_ARR_TWO,
  LIST_QUESTION_ARR_THREE,
  LIST_QUESTION_ARR_FOUR,
} from "__fixtures__";
import { styles } from "./style";

const AddNewLessonStatusListViewScreen = ({ route }) => {
  const {
    masterData,
    user,
    lesson: { studentLessonGiven },
  } = useSelector((state) => state);
  const dispatch = useDispatch();
  const { userData } = user;
  const studentData = masterData?.userList;
  const lessonStatus = masterData?.lessonStatus;
  const { date } = route.params;
  const data = studentData;
  const { t } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [mdata, setmData] = useState(studentData);
  const [tabHeadings, setTabHeadings] = useState(TAB_HEADINGS_ARR);
  const [classId, setClassId] = useState(0);
  const [currentStudentData, setCurrentStudentData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [rukuList, setRukuList] = useState(RUKU_LIST.slice(0, 39));
  const [questionNumberList, setQuestionNumberList] = useState(LIST_QUESTION_ARR_FOUR);

  const [isFalse, setIsFalse] = useState(false);
  const {
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const transformData = (_data) => {
    const {
      studentId,
      islamicKnowledge,
      islamicPractices,
      quranoQaidaLevel,
      quranoQaida,
      getIslamicKnowledgeQuestionNumber,
    } = _data || {};

    const transformedData = {
      id: studentId,
      islamic_knowledge: { name: islamicKnowledge },
      islamic_practices: { name: islamicPractices },
      level: { name: quranoQaidaLevel },
      qaida: { name: quranoQaida },
      question_number: { name: getIslamicKnowledgeQuestionNumber },
    };

    return transformedData;
  };

  const checkForBtnDisable = (item) => {
    const index = lessonStatus.findIndex((lesson) => lesson.lessonDate === date);
    if (index !== -1) {
      const transformedData = transformData(
        lessonStatus.find((student) => student.studentId === item.id)
      );

      setFilterData(transformedData);
      setIsFalse(true);
    } else {
      setFilterData(studentLessonGiven.find((student) => student.id === item.id));
    }
  };

  const onPressHandler = (item) => {
    setCurrentStudentData(item);
    setClassId(item.classId);
    setIsModalVisible(true);
    checkForBtnDisable(item);
  };

  const setTab = (id) =>
    tabHeadings.map((element) =>
      element.classId === id
        ? { ...element, tabTextColor: "white" }
        : { ...element, tabTextColor: "black" }
    );

  const onTabPress = (item) => {
    let filteredData = [];
    setTabHeadings(setTab(item.classId));
    if (item.classId === "all") {
      setmData(data);
    } else {
      filteredData = data.filter((e) => e.classId === item.classId);
      setmData(filteredData);
    }
  };

  const onSubmit = () => {
    const { qaida, level, islamic_practices, islamic_knowledge, question_number } = getValues();
    const payloadArray = SUBJECT.map((subjectItem) => {
      let chapter;
      let chapterLevel;
      if (subjectItem === "Qurano Qaida") {
        chapter = qaida.name;
        chapterLevel = level.name;
      } else if (subjectItem === "Islamic Practices") {
        chapter = islamic_practices.name;
        chapterLevel = "";
      } else if (subjectItem === "Islamic Knowledge") {
        chapter = islamic_knowledge.name;
        chapterLevel = question_number.name;
      }

      return {
        studentId: currentStudentData.id,
        createdBy: userData?.data?.name,
        lastUpdatedBy: userData?.data?.name,
        lastUpdatedOn: date,
        createdOn: date,
        classId: currentStudentData.classId,
        subject: subjectItem,
        chapter,
        chapterLevel,
        date,
      };
    });
    dispatch(
      setLessonGiven({
        id: currentStudentData.id,
        qaida,
        level,
        islamic_practices,
        islamic_knowledge,
        question_number,
      })
    );
    dispatch(setPayload(payloadArray));
    setIsModalVisible(false);
    toast.showToast(t("data_saved"));
    reset();
  };

  const handleOkay = () => {
    handleSubmit(onSubmit)();
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setIsFalse(false);
    reset();
  };

  const buttonsData = [
    { buttonText: t("okay"), onPress: () => handleOkay },
    { buttonText: t("cancel"), onPress: () => handleCancel },
  ];

  const handleQaidaChange = (selectedValue) => {
    setRukuList(RUKU_LIST.slice(0, selectedValue?.rukus));
  };

  const handleIslamicKnowledgeChange = ({ id }) => {
    const questionArrays = [
      LIST_QUESTION_ARR_ONE,
      LIST_QUESTION_ARR_TWO,
      LIST_QUESTION_ARR_THREE,
      LIST_QUESTION_ARR_FOUR,
    ];

    const selectedArray = questionArrays[id - 1];

    setQuestionNumberList(selectedArray || []);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style={styles.textStyle}>{date}</Text>
      <TabViewHeader
        textStyles={styles.tabTextStyle}
        onTabClick={onTabPress}
        headingArray={tabHeadings}
      />
      <TableHeader headingArray={TABLE_HEADINGS} />

      <FlatList
        data={mdata}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => onPressHandler(item)}>
            <CommonColumn
              keys={["index", "NAME_WITH_FATHER", "ICON"]}
              itemIndex={index + 1}
              item={item}
              iconName="plus-circle"
              iconSize={25}
            />
          </TouchableOpacity>
        )}
      />
      <Modal showModal={isModalVisible} setShowModal={() => {}} modalColor="white">
        <View flexDirection="column" justifyContent="center" alignItems="center">
          <Text color="black" fontSize="30px">
            {t("lesson_status")}
          </Text>
          <Text color="black" fontSize="xl" fontWeight="bold">
            <Text>{`${currentStudentData.name}  ولد  ${currentStudentData.fatherName}`}</Text>
          </Text>
        </View>
        <FormWithLabel
          formInputsData={LESSON_FORM_FIELDS({
            filterData,
            control,
            errors,
            t,
            classId,
            rukuList,
            questionNumberList,
            handleQaidaChange,
            handleIslamicKnowledgeChange,
          })}
        />
        <View flexDirection="row" marginTop={10}>
          {buttonsData.map((item, index) => (
            <Button
              key={useId()}
              size="xs"
              textSize="md"
              onPress={item.onPress()}
              buttonColor="colorLowBasic"
              textBold={false}
              isDisabled={index === 0 ? isFalse : false}
              style={{ width: wp(30), marginHorizontal: 5 }}
            >
              {item.buttonText}
            </Button>
          ))}
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default AddNewLessonStatusListViewScreen;
