import { useEffect } from "react";
import { FlatList, View, Text, SafeAreaView, TouchableOpacity, StyleSheet } from "react-native";
import { TableHeader } from "components";
import { useSelector, useDispatch } from "react-redux";
import { getExamsByMadarsaIds } from "redux/actions";
import { YEAR_M_D_FORMAT, USER_ROLE, YEAR_FORMAT } from "constants";
import { t } from "i18next";
import moment from "moment";
import { theme } from "utils";

const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.colorPrimary,
  },
  itemMainContainer: {
    flexDirection: "row",
    width: "100%",
  },
  container: {
    width: `${100 / 3}%`,
    justifyContent: "space-around",
    alignItems: "center",
    padding: 5,
  },
});

const ExamReports = ({ navigation, route: { params = {} } }) => {
  const { madarsaIdParam = null, madarsaNameParam = null } = params;

  const {
    userData: {
      data: { madarsaId, madarsa, madarsaName, userTypeId },
    },
  } = useSelector((state) => state.user);
  const { examMarksByMadarsaId } = useSelector((state) => state.examMarks);

  const dispatch = useDispatch();
  const exams =
    userTypeId === USER_ROLE.TEACHER
      ? JSON.parse(JSON.stringify(examMarksByMadarsaId?.[madarsaId] || {}))
      : JSON.parse(JSON.stringify(examMarksByMadarsaId?.[madarsaIdParam]?.prevYear || {}));
  delete exams.prevYear;
  const dataToShow = Object.keys(exams);
  useEffect(() => {
    if (userTypeId !== USER_ROLE.TEACHER)
      dispatch(
        getExamsByMadarsaIds({
          params: `?madarsa-ids=${madarsaIdParam}&limit=6&year=${moment().format(YEAR_FORMAT) - 1}`,
          onPrevYearRequest: true,
        })
      );
  }, []);

  const dateToShow = (item) =>
    moment(exams[item][Object.keys(exams[item])[0]].createdOn).format(YEAR_M_D_FORMAT);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TableHeader headingArray={[t("exam_number"), t("examiner"), t("date")]} />
      <FlatList
        data={dataToShow}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("ExamReportDetail", {
                examNumber: item,
                madarsaId: madarsaId || madarsaIdParam,
                madarsa: madarsa || madarsaName || madarsaNameParam,
              });
            }}
          >
            <View style={styles.mainContainer}>
              <View style={styles.itemMainContainer}>
                <View style={styles.container}>
                  <Text style={styles.text}>{item}</Text>
                </View>
                <View style={styles.container}>
                  <Text style={styles.text}>
                    {exams[item][Object.keys(exams[item])[0]].examinerName}
                  </Text>
                </View>
                <View style={styles.container}>
                  <Text style={styles.text}>{dateToShow(item)}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default ExamReports;
