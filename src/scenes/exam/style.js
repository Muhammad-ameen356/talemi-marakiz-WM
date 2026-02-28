import { StyleSheet } from "react-native";
import { hp, theme, wp } from "utils";

export const examActivityStyles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
    flexDirection: "row",
    marginVertical: hp(1),
    borderBottomWidth: 4,
    borderBottomColor: theme.colors.colorLowBasic,
  },
  twoTextContainer: {
    justifyContent: "space-between",
    flexDirection: "row",
    width: "85%",
  },
  bodyContainer: {
    width: "100%",
  },
  takenExamContainer: {
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingTop: 4,
    paddingBottom: 2,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: theme.colors.colorBasic,
  },
  takenExamText: {
    marginTop: 4,
    marginLeft: 10,
    fontSize: 16,
    color: theme.colors.colorPrimary,
  },
  idContainer: {
    paddingHorizontal: 15,
    alignItems: "center",
    textAlign: "center",
    fontSize: 12,
  },
  btnContainer: {
    marginTop: 10,
    flexDirection: "row",
    fontSize: 6,
  },
  headingTextStyle: {
    fontSize: 24,
  },
  btnTextStyle: {
    fontSize: 12,
  },
  bottomBtnContainer: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    padding: 10,
  },
});

export const twoMonthAssessmentStyles = StyleSheet.create({
  mainContainer: { flex: 1, alignItems: "center" },
  textStyle: {
    width: "100%",
    backgroundColor: theme.colors.colorBasic,
    textAlign: "center",
    color: "white",
    paddingVertical: 2,
  },
  tabTextStyle: {
    color: "white",
  },
  headerContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    background: "grey",
  },
  headerContainerText: {
    fontSize: 18,
    padding: wp(5),
  },
  itemContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: hp(2),
    borderColor: theme.colors.grayLow,
    borderBottomWidth: 1,
  },
  itemHeader: {
    backgroundColor: theme.colors.colorPrimary,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 5,
  },
  itemSubHeader: {
    backgroundColor: theme.colors.colorBasic,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemHeaderText: {
    color: "white",
    paddingTop: wp(2),
    paddingBottom: wp(1),
    fontSize: 18,
  },
  itemSubHeaderText: {
    color: "white",
    padding: wp(1),
    fontSize: 16,
  },
  itemRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemRowText: {
    padding: wp(2),
    fontSize: 16,
    color: "black",
  },
  itemMarks: {
    borderWidth: 1,
    borderColor: theme.colors.colorPrimary,
    width: "25%",
    margin: wp(2),
  },
  comments: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: theme.colors.colorPrimary,
    width: "100%",
    margin: wp(1),
  },
  itemMarksText: {
    padding: wp(2),
    textAlign: "center",
  },
});
