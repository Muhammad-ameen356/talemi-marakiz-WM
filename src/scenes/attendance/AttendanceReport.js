import { ScrollView, View } from "react-native";
import { AttendanceReportTable, HeaderButton, Text } from "components";
import { useEffect, useId } from "react";
import { TABLE_HEADING_ARR } from "__fixtures__";
import { useDispatch, useSelector } from "react-redux";
import {
  getAttendanceCount,
  markAttendanceSendToMarkaz,
  multipleAttendanceReport,
} from "redux/actions";
import { attendanceReportStyle } from "./style";

const AttendanceReport = ({ navigation }) => {
  const { attendanceReport } = useSelector((state) => state.attendance);
  const dispatch = useDispatch();

  const isAttendanceReport = attendanceReport.length > 0;

  const handleSubmit = async () => {
    const multipleAttendanceReportPayload = multipleAttendanceReport({
      attendanceReport,
    });

    dispatch(markAttendanceSendToMarkaz({ multipleAttendanceReportPayload }));
  };

  const sendToMarkazHeaderButton = () => (
    <HeaderButton text="send_to_markaz" onPress={handleSubmit} disabled={!isAttendanceReport} />
  );

  useEffect(() => {
    navigation.setOptions({
      headerRight: sendToMarkazHeaderButton,
    });
  }, []);

  return (
    <View style={attendanceReportStyle.mainContainer}>
      <View style={attendanceReportStyle.headingMainContainer}>
        {TABLE_HEADING_ARR.map((item) => (
          <View key={useId()} style={[attendanceReportStyle.headingItem, { width: item.width }]}>
            <Text>{item.title}</Text>
          </View>
        ))}
      </View>
      <ScrollView>
        {isAttendanceReport &&
          attendanceReport.map((item, index) => {
            const morning = item[1];
            const afternoon = item[2];
            const evening = item[3];

            const morningShiftAttendanceCount = getAttendanceCount(morning);
            const afternoonShiftAttendanceCount = getAttendanceCount(afternoon);
            const eveningShiftAttendanceCount = getAttendanceCount(evening);

            return (
              <AttendanceReportTable
                key={item?.date}
                item={item}
                id={index + 1}
                morning={morning}
                evening={evening}
                afternoon={afternoon}
                morningShiftAttendanceCount={morningShiftAttendanceCount}
                afternoonShiftAttendanceCount={afternoonShiftAttendanceCount}
                eveningShiftAttendanceCount={eveningShiftAttendanceCount}
              />
            );
          })}
      </ScrollView>
    </View>
  );
};

export default AttendanceReport;
