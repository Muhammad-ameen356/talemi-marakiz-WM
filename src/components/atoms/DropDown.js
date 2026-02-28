import { fontName } from "constants";
import { useController } from "react-hook-form";
import { StyleSheet } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { theme } from "utils";
import Text from "./Text";

const styles = StyleSheet.create({
  dropdown: {
    height: 50,
    borderColor: theme.colors.colorPrimary,
    borderBottomWidth: 1,
    writingDirection: "rtl",
  },
  dropdownErr: {
    marginTop: 10,
    height: 50,
    borderColor: "red",
    borderBottomWidth: 1,
  },
  writingDirection: {
    writingDirection: "rtl",
  },
});

const DropDown = ({
  name = "dropdown",
  data = [],
  control,
  errors,
  defaultValue = "",
  rules = {},
  placeholder = "",
  labelKey = "label",
  valueKey = "value",
  itemTextStyle = {},
  dropdownStyle = styles.dropdown,
  dropdownErrStyle = styles.dropdownErr,
  selectedTextStyle = {},
  onChangeFunction = () => {},
  ...rest
}) => {
  const { field } = useController({
    control,
    defaultValue,
    name,
    rules: {
      ...rules,
    },
  });

  return (
    <>
      <Dropdown
        style={errors[name] ? dropdownErrStyle : dropdownStyle}
        selectedTextStyle={{ ...styles.writingDirection, ...selectedTextStyle }}
        fontFamily={fontName}
        itemContainerStyle={styles.writingDirection}
        itemTextStyle={{ ...styles.writingDirection, ...itemTextStyle }}
        showsVerticalScrollIndicator={false}
        control={control}
        activeColor={theme.colors.colorBasic}
        data={data}
        labelField={labelKey}
        valueField={valueKey}
        value={field.value}
        onChange={(e) => {
          field.onChange(e);
          onChangeFunction(e);
        }}
        placeholder={placeholder}
        {...rest}
      />
      {errors[name]?.message && <Text>{errors[name]?.message}</Text>}
    </>
  );
};

export default DropDown;
