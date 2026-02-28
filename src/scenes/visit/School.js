import { CommonColumn, Icon, TableHeader } from "components";
import { View, FlatList, TouchableOpacity } from "react-native";
import { SCHOOL_HEADING_ARR } from "__fixtures__";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { theme } from "utils";

const School = ({ route, navigation }) => {
  const { visitScreenItems } = route.params;
  const { formData } = useSelector((state) => state.visit);

  const addButton = () => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("madarsaVisitForm", {
          visitScreenItems,
        })
      }
    >
      <Icon iconName="plus-circle" />
    </TouchableOpacity>
  );
  const itemPressHandler = (item) => {
    navigation.navigate("madarsaVisitForm", {
      visitScreenItems,
      schoolScreenItems: item,
    });
  };

  useEffect(() => {
    navigation.setOptions({ headerRight: addButton });
  }, [navigation]);

  const itemData = formData.filter((item) => item?.madarsaData?.id === visitScreenItems?.id);

  return (
    <View>
      <TableHeader headingArray={SCHOOL_HEADING_ARR} py="2" />
      <FlatList
        data={itemData}
        keyExtractor={(item) => item.uniquekeyname}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => itemPressHandler(item)}>
            <View
              style={{
                backgroundColor: item?.isSend ? theme.colors.platinum : theme.colors.lightRed,
              }}
            >
              <CommonColumn
                keys={["index", "date", "teacherName"]}
                itemIndex={index + 1}
                item={item}
              />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default School;
