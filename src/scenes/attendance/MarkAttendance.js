import {
  DropDown,
  FormInput,
  HeaderButton,
  SubColWithSelect,
  TableHeader,
  TabViewHeader,
  Text,
} from "components";
import { SHIFT_OPTIONS, YEAR_M_D_FORMAT } from "constants";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, SafeAreaView, TouchableOpacity, View } from "react-native";
import { useNetInfo } from "@react-native-community/netinfo";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { MARK_ATTENDANCE_TABLE_HEADER, TAB_HEADINGS_ARR } from "__fixtures__";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { getLocation, locationPermission, theme, toast } from "utils";
import {
  updateAttendance,
  attendanceStatusObjInUserList,
  filterListByStudentType,
  addAttendanceToReducer,
  attendanceRecordCheckAndRefill,
  startLoading,
  stopLoading,
} from "redux/reducers";
import { markAttendance } from "./style";

const START_TIME_FORMAT = moment("2015-01-16T08:00").format("hh:mm");
const END_TIME_FORMAT = moment("2015-01-16T10:00").format("hh:mm");
const TODAY_DATE = moment().format(YEAR_M_D_FORMAT);

const MarkAttendance = ({ navigation }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const flatListRef = useRef();

  const [startTime, setStartTime] = useState(START_TIME_FORMAT);
  const [endTime, setEndTime] = useState(END_TIME_FORMAT);
  const [isEndPickerVisible, setEndPickerVisibility] = useState(false);
  const [isStartPickerVisible, setStartPickerVisibility] = useState(false);
  const [tabHeadings, setTabHeadings] = useState(TAB_HEADINGS_ARR);
  const momentDate = moment().format();

  const { isConnected } = useNetInfo();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const { updatedStudentLists, filteredStudentList, attendanceReport } = useSelector(
    (state) => state.attendance
  );
  const { userList } = useSelector((state) => state.masterData);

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
    goToTop();
    setTabHeadings(setTab(item.classId));
    dispatch(filterListByStudentType({ item }));
  };

  const checkToFill = (shift) => {
    const findByDateInAttReport = attendanceReport.find((i) => i.date === TODAY_DATE);
    const shiftValue = shift?.value;

    if (attendanceReport.length > 0 && findByDateInAttReport) {
      dispatch(attendanceRecordCheckAndRefill({ shiftValue: shift?.value, findByDateInAttReport }));

      const shiftObject = findByDateInAttReport[shiftValue];
      setStartTime(shiftObject?.startTime || START_TIME_FORMAT);
      setEndTime(shiftObject?.endTime || END_TIME_FORMAT);
    }
  };

  const locationHandler = async () => {
    try {
      const isLocationPermissionGiven = await locationPermission();
      if (isLocationPermissionGiven) {
        const { coords } = await getLocation(isConnected);
        return coords;
      }
      throw Error("Please Enable Location");
    } catch (error) {
      toast.showToast(t(error?.message || "Error"));
      return null;
    }
  };

  const onSubmit = async ({ shiftId }) => {
    dispatch(startLoading());
    const coords = await locationHandler();
    if (coords) {
      dispatch(
        addAttendanceToReducer({
          date: moment(momentDate).format(YEAR_M_D_FORMAT),
          shiftId,
          updatedStudentLists,
          startTime,
          endTime,
          latitude: coords.latitude,
          longitude: coords.longitude,
        })
      );
      dispatch(stopLoading());
      return navigation.goBack();
    }
    dispatch(stopLoading());
    return toast.showToast(t("attendance_not_saved"));
  };

  const saveHeaderButton = () => <HeaderButton text="save" onPress={handleSubmit(onSubmit)} />;

  const hideDatePicker = () => {
    setEndPickerVisibility(false);
    setStartPickerVisibility(false);
  };

  const startTimeConfirm = (time) => {
    setStartTime(moment(time).format("hh:mm"));
    hideDatePicker();
  };

  const endTimeConfirm = (time) => {
    setEndTime(moment(time).format("hh:mm"));
    hideDatePicker();
  };

  const onAttendanceChange = ({ e: updatedObj, item }) => {
    dispatch(updateAttendance({ item, value: updatedObj }));
  };

  useEffect(() => {
    navigation?.setOptions({ headerRight: saveHeaderButton });
  }, [updatedStudentLists, startTime, endTime]);

  useEffect(() => {
    if (userList) {
      dispatch(attendanceStatusObjInUserList({ userList }));
    }
  }, [userList]);

  useEffect(() => {
    onTabPress({ classId: "all" });
    checkToFill({ value: "1" });
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TabViewHeader
        textStyles={markAttendance.tabTextStyle}
        onTabClick={onTabPress}
        headingArray={tabHeadings}
      />
      <View style={markAttendance.mainContainer}>
        {/* Class Shift  */}
        <View style={markAttendance.innerContainer}>
          <Text style={markAttendance.text}>{t("shift")}</Text>
          <DropDown
            name="shiftId"
            control={control}
            errors={errors}
            data={SHIFT_OPTIONS}
            placeholder={null}
            dropdownStyle={{
              width: "80%",
              borderWidth: 1,
              borderColor: theme.colors.colorPrimary,
            }}
            selectedTextStyle={{ marginLeft: 10, color: "black" }}
            renderRightIcon={() => {}}
            defaultValue={SHIFT_OPTIONS[0]}
            onChangeFunction={checkToFill}
          />
        </View>
        {/*  Date  */}
        <View style={markAttendance.innerContainer}>
          <Text style={markAttendance.text}>{t("date")}</Text>
          <FormInput
            name="date"
            control={control}
            errors={errors}
            inputStyle={markAttendance.dateInput}
            editable={false}
            defaultValue={moment(momentDate).format("MMM Do YYYY")}
          />
        </View>
      </View>

      <View style={markAttendance.mainContainer}>
        {/* Class starting time */}
        <View style={markAttendance.innerContainer}>
          <Text style={markAttendance.text}>{t("start")}</Text>
          <TouchableOpacity
            style={markAttendance.timePicker}
            onPress={() => setStartPickerVisibility(true)}
          >
            <Text style={markAttendance.alignRight}>{`${startTime}`}</Text>
          </TouchableOpacity>
          <DateTimePickerModal
            isVisible={isStartPickerVisible}
            mode="time"
            onConfirm={startTimeConfirm}
            onCancel={hideDatePicker}
          />
        </View>

        {/* Class ending time */}
        <View style={markAttendance.innerContainer}>
          <Text style={markAttendance.text}>{t("end")}</Text>
          <TouchableOpacity
            style={markAttendance.timePicker}
            onPress={() => setEndPickerVisibility(true)}
          >
            <Text style={markAttendance.alignRight}>{`${endTime}`}</Text>
          </TouchableOpacity>
          <DateTimePickerModal
            isVisible={isEndPickerVisible}
            mode="time"
            onConfirm={endTimeConfirm}
            onCancel={hideDatePicker}
          />
        </View>
      </View>

      <TableHeader headingArray={MARK_ATTENDANCE_TABLE_HEADER} py="1.5" />

      <FlatList
        ref={flatListRef}
        data={filteredStudentList}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <SubColWithSelect
            onAttendanceChange={onAttendanceChange}
            item={item}
            itemId={index + 1}
            control={control}
            errors={errors}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default MarkAttendance;
