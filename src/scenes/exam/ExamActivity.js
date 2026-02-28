import { Button, Text, Icon } from "components";
import { t } from "i18next";
import { isEmpty } from "lodash";
import { FlatList, View } from "react-native";
import { useSelector } from "react-redux";
import { theme, toast, wp } from "utils";
import { EXAM_ACTIVITY_DATA } from "__fixtures__";
import { USER_ROLE } from "constants";
import { examActivityStyles as styles } from "./style";

const { MARKIZ_NIGRAN } = USER_ROLE;

const ExamActivity = ({
  navigation,
  route: {
    params: { madarsaId, madarsaName, locationName },
  },
}) => {
  const navigationHandler = ({ screen, params = {} }) => {
    navigation.navigate(screen, params);
  };
  const { formData } = useSelector(({ visit }) => visit);
  const {
    userTypeId,
    userData: { data: { name } = {} },
  } = useSelector(({ user }) => user);
  const { examMarksByMadarsaId } = useSelector(({ examMarks }) => examMarks);

  return (
    <View>
      <FlatList
        data={EXAM_ACTIVITY_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const exam = examMarksByMadarsaId[madarsaId]?.[item?.id];
          const isExamTaken = exam?.sentToServer;
          const examinerName = !isEmpty(exam)
            ? exam[Object.keys(exam)?.[0]]?.examinerName || (isExamTaken && name)
            : "unknown";
          return (
            <>
              <View style={styles.container}>
                <View style={styles.idContainer}>
                  <Text style={styles.headingTextStyle}>{item.id}</Text>
                </View>
                <View style={styles.bodyContainer}>
                  <View style={styles.twoTextContainer}>
                    <Text style={styles.headingTextStyle}>{item.title} </Text>
                    {isExamTaken && (
                      <View style={styles.takenExamContainer}>
                        <Icon iconName="lock" color={theme.colors.colorBasic} />
                        <Text style={styles.takenExamText}>{`ممتحن: ${t(examinerName)}`}</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.btnContainer}>
                    <Button
                      onPress={() =>
                        navigationHandler({
                          screen: "twoMonthAssessment",
                          params: {
                            title: item.title,
                            madarsaName,
                            madarsaId,
                            examNumber: index + 1,
                          },
                        })
                      }
                      buttonColor={theme.colors.colorLowBasic}
                    >
                      <Text style={styles.btnTextStyle}>
                        {t("educational_report_for_last_two_months")}
                      </Text>
                    </Button>
                    {userTypeId === MARKIZ_NIGRAN && (
                      <Button
                        onPress={() => {
                          const examNumber = index + 1;
                          if (isEmpty(examMarksByMadarsaId[madarsaId]?.[examNumber])) {
                            toast.showToast(t("please_take_exam"));
                          } else {
                            const itemData = formData.filter(
                              (el) =>
                                el?.madarsaData?.id === madarsaId ||
                                (el?.madarsaId === madarsaId && el?.examNumber === index + 1)
                            );
                            navigationHandler({
                              screen: "madarsaVisitForm",
                              params: {
                                madarsaId,
                                examNumber,
                                madarsaName,
                                locationName,
                                ...(itemData && { schoolScreenItems: itemData[0] }),
                              },
                            });
                          }
                        }}
                        style={{ marginLeft: wp(5) }}
                        buttonColor={theme.colors.colorLowBasic}
                      >
                        <Text style={styles.btnTextStyle}>{t("form_for_markazi_nigran")}</Text>
                      </Button>
                    )}
                  </View>
                </View>
              </View>
              {index === EXAM_ACTIVITY_DATA.length - 1 && (
                <View style={styles.bottomBtnContainer}>
                  <Button
                    onPress={() => {
                      navigation.navigate("examReport", {
                        madarsaNameParam: madarsaName,
                        madarsaIdParam: madarsaId,
                      });
                    }}
                    style={{ width: wp(50) }}
                    buttonColor={theme.colors.colorBasic}
                  >
                    <Text style={{ fontSize: 15, color: "white" }}>{t("last_year_exams")}</Text>
                  </Button>
                </View>
              )}
            </>
          );
        }}
      />
    </View>
  );
};
export default ExamActivity;
