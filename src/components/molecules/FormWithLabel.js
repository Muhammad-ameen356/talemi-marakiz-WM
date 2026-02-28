import { fontName } from "constants";
import { StyleSheet, View } from "react-native";
import { BlankInput, DropDown, Text, DynamicInput } from "components";
import { theme } from "utils";
import FormInput from "./FormInput";

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 6,
    marginHorizontal: 15,
  },
  label: {
    writingDirection: "rtl",
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  countContainer: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.colorPrimary,
    borderRadius: 50,
  },
  labelAndCountContainer: {
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: 10,
  },
  countText: {
    fontSize: 16,
    color: theme.colors.black,
    fontFamily: fontName,
  },
});

const FormWithLabel = ({ formInputsData }) => {
  const componentType = {
    FormInput,
    DropDown,
    BlankInput,
    DynamicInput,
  };
  return formInputsData.map((item, index) => {
    const GenericComponent = componentType[item?.component] || FormInput;
    const showCount = item?.showCount === undefined;
    return (
      <View key={`${item.id + index}`} style={styles.inputContainer}>
        {item?.label && (
          <View style={styles.labelAndCountContainer}>
            {showCount && (
              <View style={styles.countContainer}>
                <Text style={styles.countText}>{index + 1}</Text>
              </View>
            )}
            <Text style={styles.label}>{item.label}</Text>
          </View>
        )}
        <GenericComponent
          name={item?.name}
          control={item?.control}
          defaultValue={item?.defaultValue}
          value={item?.value || item?.defaultValue}
          rules={item?.rules}
          label={item?.label}
          placeholder={item?.placeholder}
          errors={item?.errors}
          {...item}
        />
      </View>
    );
  });
};

export default FormWithLabel;
