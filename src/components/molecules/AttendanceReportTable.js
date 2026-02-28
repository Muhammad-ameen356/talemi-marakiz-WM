import { View } from "react-native";
import { Text } from "components";
import { attendanceReportTable } from "scenes/attendance/style";
import { t } from "i18next";
import moment from "moment";

const AttendanceReportTable = ({
  item,
  id,
  morning,
  evening,
  afternoon,
  morningShiftAttendanceCount,
  afternoonShiftAttendanceCount,
  eveningShiftAttendanceCount,
}) => {
  const isMorningShiftEmpty = Object.keys(morningShiftAttendanceCount).length === 0;
  const isAfternoonShiftEmpty = Object.keys(afternoonShiftAttendanceCount).length === 0;
  const isEveningShiftEmpty = Object.keys(eveningShiftAttendanceCount).length === 0;

  return (
    <View style={attendanceReportTable.mainContainer}>
      <View style={[attendanceReportTable.col1, attendanceReportTable.commonCol]}>
        <Text>{id}</Text>
      </View>
      <View style={[attendanceReportTable.col2, attendanceReportTable.commonCol]}>
        <Text style={{ textAlign: "center" }}>{moment(item?.date).format("MMM DD")}</Text>
      </View>
      <View style={[attendanceReportTable.col3, attendanceReportTable.commonCol]}>
        <View style={[attendanceReportTable.col3Sec1, attendanceReportTable.commonCol3Sec]}>
          <Text>{t("morning")}</Text>
        </View>
        <View style={[attendanceReportTable.col3Sec2, attendanceReportTable.commonCol3Sec]}>
          <Text>{t("afternoon")}</Text>
        </View>
        <View style={[attendanceReportTable.col3Sec3, attendanceReportTable.commonCol3Sec]}>
          <Text>{t("evening")}</Text>
        </View>
      </View>
      <View style={[attendanceReportTable.col4, attendanceReportTable.commonCol]}>
        <View style={[attendanceReportTable.col5Sec1, attendanceReportTable.commonCol5Sec]}>
          <View style={attendanceReportTable.col5innerSec1}>
            <Text>{morning ? morning?.startTime : "00:00"}</Text>
          </View>
          <View style={attendanceReportTable.col5innerSec2}>
            <Text>{morning ? morning?.endTime : "00:00"}</Text>
          </View>
        </View>
        <View style={[attendanceReportTable.col5Sec2, attendanceReportTable.commonCol5Sec]}>
          <View style={attendanceReportTable.col5innerSec1}>
            <Text>{afternoon ? afternoon?.startTime : "00:00"}</Text>
          </View>
          <View style={attendanceReportTable.col5innerSec2}>
            <Text>{afternoon ? afternoon?.endTime : "00:00"}</Text>
          </View>
        </View>
        <View style={[attendanceReportTable.col5Sec3, attendanceReportTable.commonCol5Sec]}>
          <View style={attendanceReportTable.col5innerSec1}>
            <Text>{evening ? evening?.startTime : "00:00"}</Text>
          </View>
          <View style={attendanceReportTable.col5innerSec1}>
            <Text>{evening ? evening?.endTime : "00:00"}</Text>
          </View>
        </View>
      </View>
      <View style={[attendanceReportTable.col5, attendanceReportTable.commonCol]}>
        <View style={[attendanceReportTable.col5Sec1, attendanceReportTable.commonCol5Sec]}>
          <Text>{isMorningShiftEmpty ? "--" : morningShiftAttendanceCount?.presentCount}</Text>
        </View>
        <View style={[attendanceReportTable.col5Sec2, attendanceReportTable.commonCol5Sec]}>
          <Text>{isAfternoonShiftEmpty ? "--" : afternoonShiftAttendanceCount?.presentCount}</Text>
        </View>
        <View style={[attendanceReportTable.col5Sec3, attendanceReportTable.commonCol5Sec]}>
          <Text>{isEveningShiftEmpty ? "--" : eveningShiftAttendanceCount?.presentCount}</Text>
        </View>
      </View>
      <View style={[attendanceReportTable.col6, attendanceReportTable.commonCol]}>
        <View style={[attendanceReportTable.col6Sec1, attendanceReportTable.commonCol6Sec]}>
          <Text>{isMorningShiftEmpty ? "--" : morningShiftAttendanceCount?.absentCount}</Text>
        </View>
        <View style={[attendanceReportTable.col6Sec2, attendanceReportTable.commonCol6Sec]}>
          <Text>{isAfternoonShiftEmpty ? "--" : afternoonShiftAttendanceCount?.absentCount}</Text>
        </View>
        <View style={[attendanceReportTable.col6Sec3, attendanceReportTable.commonCol6Sec]}>
          <Text>{isEveningShiftEmpty ? "--" : eveningShiftAttendanceCount?.absentCount}</Text>
        </View>
      </View>
      <View style={[attendanceReportTable.col7, attendanceReportTable.commonCol]}>
        <View style={[attendanceReportTable.col7Sec1, attendanceReportTable.commonCol7Sec]}>
          <Text>{isMorningShiftEmpty ? "--" : morningShiftAttendanceCount?.rukhsatCount}</Text>
        </View>
        <View style={[attendanceReportTable.col7Sec2, attendanceReportTable.commonCol7Sec]}>
          <Text>{isAfternoonShiftEmpty ? "--" : afternoonShiftAttendanceCount?.rukhsatCount}</Text>
        </View>
        <View style={[attendanceReportTable.col7Sec3, attendanceReportTable.commonCol7Sec]}>
          <Text>{isEveningShiftEmpty ? "--" : eveningShiftAttendanceCount?.rukhsatCount}</Text>
        </View>
      </View>
      <View style={[attendanceReportTable.col8, attendanceReportTable.commonCol]}>
        <View style={[attendanceReportTable.col8Sec1, attendanceReportTable.commonCol8Sec]}>
          <Text>{isMorningShiftEmpty ? "--" : morningShiftAttendanceCount?.totalCount}</Text>
        </View>
        <View style={[attendanceReportTable.col8Sec2, attendanceReportTable.commonCol8Sec]}>
          <Text>{isAfternoonShiftEmpty ? "--" : afternoonShiftAttendanceCount?.totalCount}</Text>
        </View>
        <View style={[attendanceReportTable.col8Sec3, attendanceReportTable.commonCol8Sec]}>
          <Text>{isEveningShiftEmpty ? "--" : eveningShiftAttendanceCount?.totalCount}</Text>
        </View>
      </View>
    </View>
  );
};

export default AttendanceReportTable;
