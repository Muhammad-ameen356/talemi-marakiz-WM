import { Center, FlatList, Stack, Icon, Text } from "components";
import { TouchableOpacity } from "react-native";
import { PropTypes } from "prop-types";
import { truncate } from "lodash";
import TableHeader from "./TableHeader";

const ListView = ({
  headingArray,
  data,
  uniqueKey,
  keys,
  w,
  additionalProps,
  style,
  onPress,
  icon,
  textProps,
  columnStyles,
}) => (
  <>
    {headingArray.length !== 0 && <TableHeader headingArray={headingArray} />}
    <FlatList
      data={data}
      keyExtractor={(item) => item[uniqueKey]}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => onPress(item)}>
          <Stack
            direction="row"
            justifyContent="space-around"
            borderBottomWidth="2"
            borderBottomColor="colorBasic"
            py="15"
            backgroundColor={item?.isSeen === 0 ? "primary.100" : "white"}
          >
            {keys.map((currentElement) => (
              <Center style={columnStyles} w={w} _text={textProps} key={currentElement}>
                <Text>{truncate(item[currentElement], { length: 20 })}</Text>
              </Center>
            ))}
            {icon && <Icon iconName={icon} />}
          </Stack>
        </TouchableOpacity>
      )}
      style={style}
      {...additionalProps}
    />
  </>
);

ListView.defaultProps = {
  data: [],
  headingArray: [],
  additionalProps: {},
  style: {},
  columnStyles: {},
  uniqueKey: "id",
  w: "25%",
  keys: [],
  icon: "",
  onPress: () => {},
  textProps: { fontSize: "md", fontWeight: "semibold" },
};

ListView.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({})),
  headingArray: PropTypes.arrayOf(PropTypes.string),
  keys: PropTypes.arrayOf(PropTypes.string),
  additionalProps: PropTypes.shape({}),
  style: PropTypes.shape({}),
  columnStyles: PropTypes.shape({}),
  textProps: PropTypes.shape({}),
  uniqueKey: PropTypes.string,
  w: PropTypes.string,
  icon: PropTypes.string,
  onPress: PropTypes.func,
};

export default ListView;
