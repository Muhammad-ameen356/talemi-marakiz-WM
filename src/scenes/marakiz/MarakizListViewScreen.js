import { FlatList, TouchableOpacity, SafeAreaView } from "react-native";
import { CommonColumn, TableHeader } from "components";
import { useSelector } from "react-redux";
import { MADARIS_HEADING_ARR, MARAKIS_KEY_ARR } from "__fixtures__";

const MarakizListViewScreen = ({ navigation }) => {
  const { allTehsil } = useSelector(({ masterData }) => masterData);

  const navigationHandler = ({ screen, params = {} }) => {
    navigation.navigate(screen, params);
  };

  // console.log(allTehsil[0]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TableHeader headingArray={MADARIS_HEADING_ARR} py="2" />
      <FlatList
        data={allTehsil}
        keyExtractor={(_, index) => index}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() =>
              navigationHandler({
                screen: "TabNavigator",
                params: item.id,
              })
            }
          >
            <CommonColumn keys={MARAKIS_KEY_ARR} item={item} itemIndex={index + 1} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};
export default MarakizListViewScreen;
