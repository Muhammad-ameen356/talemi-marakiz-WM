import { useState, useEffect, useRef } from "react";
import { TableHeader, TabViewHeader, Text } from "components";
import { SafeAreaView, FlatList, TouchableOpacity, View } from "react-native";
import { STUDENT_TABLE_HEADER, TAB_HEADINGS_ARR } from "__fixtures__";
import { useSelector } from "react-redux";
import { styles, studentItemStyle } from "./style";

const StudentsScreen = ({ navigation }) => {
  const { students } = useSelector((state) => state.students);
  const [newData, setNewData] = useState(students);
  const [tabHeadings, setTabHeadings] = useState(TAB_HEADINGS_ARR);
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
    goToTop();
    setTabHeadings(setTab(item.classId));
    if (item.classId === "all") {
      setNewData(students);
    } else {
      const filteredData = students.filter((e) => e.classId === item.classId);
      setNewData(filteredData);
    }
  };

  const onItemPressHandler = (item) => {
    navigation.navigate("AddEditStudentScreen", { student: item });
  };

  useEffect(() => {
    onTabPress({ classId: "all" });
  }, [students]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TabViewHeader
        textStyles={styles.tabTextStyle}
        onTabClick={onTabPress}
        headingArray={tabHeadings}
      />
      <TableHeader headingArray={STUDENT_TABLE_HEADER} />

      <FlatList
        ref={flatListRef}
        data={newData}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => {
              onItemPressHandler(item);
            }}
          >
            <View style={studentItemStyle.mainContainer}>
              <View style={studentItemStyle.itemMainContainer}>
                <View style={studentItemStyle.container}>
                  <Text>{index + 1}</Text>
                </View>
                <View style={studentItemStyle.container}>
                  <Text>{`${item.name}  ولد  ${item.fatherName}`}</Text>
                </View>
                <View style={studentItemStyle.container}>
                  <Text>{item.status === "A" && "ف"}</Text>
                </View>
                <View style={[studentItemStyle.container]}>
                  <Text style={studentItemStyle.smallFont}>{item.quranQaida}</Text>
                  <Text style={studentItemStyle.smallFont}>{item.islamicTeachings}</Text>
                  <Text style={studentItemStyle.smallFont}>{item.islamicKnowledge}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default StudentsScreen;
