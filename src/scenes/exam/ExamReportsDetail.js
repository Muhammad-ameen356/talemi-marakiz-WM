import { useSelector } from "react-redux";
import { Text } from "components";
import { SafeAreaView, View, FlatList, TextInput } from "react-native";
import { EXAM_TEST_NUMBER, USER_ROLE } from "constants";
import { EXAM_STATUS_T } from "__fixtures__";
import { t } from "i18next";
import { twoMonthAssessmentStyles as styles } from "./style";

const ExamReportsDetail = ({ route }) => {
  const { examMarksByMadarsaId } = useSelector((state) => state.examMarks);
  const {
    userData: {
      data: { userTypeId },
    },
  } = useSelector((state) => state.user);

  const { examNumber, madarsaId, madarsa } = route.params;
  const examMarksToShow =
    userTypeId === USER_ROLE.TEACHER
      ? examMarksByMadarsaId[madarsaId]
      : examMarksByMadarsaId[madarsaId].prevYear;
  const cloneExamMarks = JSON.parse(JSON.stringify(examMarksToShow[examNumber]));
  delete cloneExamMarks.sentToServer;
  delete cloneExamMarks.uniquekeyname;
  delete cloneExamMarks.prevYear;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerContainerText}>{EXAM_TEST_NUMBER[examNumber].label}</Text>
        <Text style={styles.headerContainerText}>{madarsa}</Text>
      </View>
      <FlatList
        data={Object.values(cloneExamMarks)}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.itemContainer}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemHeaderText}>{index + 1}</Text>
              <Text style={styles.itemHeaderText}>
                {item.studentname} {item.fatherName && `${t("son")} ${item.fatherName}`}
              </Text>
              <Text style={styles.itemHeaderText}>{t(EXAM_STATUS_T[item.status]) || ""}</Text>
            </View>
            <View style={styles.itemRow}>
              <Text style={styles.itemRowText}>{item.lessonstatusdeniyaat || ""}</Text>
              <View style={styles.itemMarks}>
                <TextInput
                  value={item.theoryNumbers?.toString() || ""}
                  backgroundColor="white"
                  keyboardType="numeric"
                  placeholder="0"
                  inputMode="numeric"
                  style={{ textAlign: "center", fontSize: 18, color: "black" }}
                  editable={false}
                  selectTextOnFocus={false}
                />
              </View>
            </View>
            <View style={styles.itemRow}>
              <Text style={styles.itemRowText}>{item.lessonstatusquranoqaida || ""}</Text>
              <View style={styles.itemMarks}>
                <TextInput
                  value={item.duaNumbers?.toString() || ""}
                  backgroundColor="white"
                  keyboardType="numeric"
                  placeholder="0"
                  inputMode="numeric"
                  style={{ textAlign: "center", fontSize: 18, color: "black" }}
                  editable={false}
                  selectTextOnFocus={false}
                />
              </View>
            </View>
            <View style={styles.itemRow}>
              <Text style={styles.itemRowText}>{item.lessonstatustaleemulislam || ""}</Text>
              <View style={styles.itemMarks}>
                <TextInput
                  value={item.namazNumbers?.toString() || ""}
                  backgroundColor="white"
                  keyboardType="numeric"
                  placeholder="0"
                  inputMode="numeric"
                  style={{ textAlign: "center", fontSize: 18, color: "black" }}
                  editable={false}
                  selectTextOnFocus={false}
                />
              </View>
            </View>
            <View style={styles.itemRow}>
              <View style={styles.comments}>
                <TextInput
                  value={item.comments || ""}
                  placeholder=""
                  editable={false}
                  selectTextOnFocus={false}
                  style={{ textAlign: "right", fontSize: 18, color: "black" }}
                />
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default ExamReportsDetail;
