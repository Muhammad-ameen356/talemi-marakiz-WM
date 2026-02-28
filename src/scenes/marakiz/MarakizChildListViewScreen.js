import { View, FlatList, TouchableOpacity } from "react-native";
import { TableHeader, Text } from "components";
import { useSelector } from "react-redux";
import { MADARIS_CHILD_HEADING_ARR } from "__fixtures__";
import { madarsaItemStyle } from "./style";

const MarakizChildListViewScreen = ({ route }) => {
  const { madarisWithTehsil, madaris, allStudents } = useSelector((state) => state.masterData);
  const madarssaArray = route.params
    ? madarisWithTehsil.filter((item) => item.tehsilId === route.params)
    : madaris;
  const studentArray = allStudents.data ?? [];

  const getStudentCount = (madarsaId) =>
    studentArray.filter((student) => student.madarsaId === madarsaId.toString()).length;

  return (
    <View>
      <TableHeader headingArray={MADARIS_CHILD_HEADING_ARR} py="2" />
      <FlatList
        data={madarssaArray}
        keyExtractor={(item, index) => item.id + (index + 1)}
        renderItem={({ item, index }) => (
          <TouchableOpacity>
            <View style={madarsaItemStyle.mainContainer}>
              <View style={madarsaItemStyle.itemMainContainer}>
                <View style={madarsaItemStyle.container}>
                  <Text>{index + 1}</Text>
                </View>
                <View style={[madarsaItemStyle.container]}>
                  <Text style={madarsaItemStyle.smallFont}>{item.name}</Text>
                  <Text style={madarsaItemStyle.smallFont}>{item.locationName}</Text>
                </View>
                <View style={madarsaItemStyle.container}>
                  <Text>{item.teacherName}</Text>
                </View>
                <View style={[madarsaItemStyle.container]}>
                  <Text style={madarsaItemStyle.smallFont}>
                    {item.studentCount || getStudentCount(item.id)}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};
export default MarakizChildListViewScreen;
