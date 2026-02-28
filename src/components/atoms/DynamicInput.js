import { useController } from "react-hook-form";
import { StyleSheet, TextInput } from "react-native";
import { theme, wp } from "utils";
import { TouchableOpacity } from "react-native-gesture-handler";
import { useEffect, useState } from "react";
import { Icon, View } from "components";
import { isEmpty } from "lodash";

const styles = StyleSheet.create({
  input: {
    borderBottomWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
    marginTop: 5,
    borderColor: theme.colors.colorPrimary,
    width: "85%",
    writingDirection: "rtl",
  },
  inputErr: {
    borderBottomWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderColor: "red",
    writingDirection: "rtl",
  },
});

const DynamicInput = ({
  name = "dynamicInput",
  control,
  errors,
  defaultValue = "",
  rules = {},
  placeholder = "",
  inputErrStyle = styles.inputErr,
  inputStyle = styles.input,
}) => {
  const { field } = useController({
    control,
    defaultValue,
    name,
    rules,
  });
  const [inputs, setInputs] = useState([{ value: defaultValue || "", placeholder: "placeholder" }]);

  useEffect(() => {
    let concatenatedString = "";
    inputs.forEach((input, index) => {
      const commaSeparation = index !== inputs.length - 1 ? "," : "";
      concatenatedString += input.value && input.value + commaSeparation;
    });
    field.onChange(concatenatedString);
  }, [inputs]);

  return inputs.map((input, index) => (
    <View
      style={{
        flexDirection: "row",
        width: wp(90),
        alignItems: "center",
        justifyContent: "space-between",
        border: "1px solid red",
      }}
    >
      <TextInput
        value={input.value}
        placeholder={placeholder}
        onChangeText={(val) => {
          setInputs((prevData) => {
            const updatedInputs = [...prevData];
            updatedInputs[index].value = val;
            return updatedInputs;
          });
        }}
        style={errors[name] ? inputErrStyle : inputStyle}
      />
      {(index === 0 && inputs.length - 1 === 0) ||
      (index === inputs.length - 1 && !isEmpty(input.value)) ? (
        <TouchableOpacity
          style={{
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 30,
            backgroundColor: "teal",
            borderRadius: 50,
          }}
          onPress={() => {
            setInputs((prevData) => [...prevData, { value: "", placeholder: "placeholder" }]);
          }}
        >
          <Icon iconName="plus" size={20} color="white" />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={{
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 30,
            backgroundColor: "red",
            borderRadius: 50,
          }}
          onPress={() => {
            setInputs((prevData) => {
              const updatedData = [...prevData];
              updatedData.splice(index, 1);
              return updatedData;
            });
          }}
        >
          <Icon iconName="minus" size={20} color="white" />
        </TouchableOpacity>
      )}
    </View>
  ));
};

export default DynamicInput;
