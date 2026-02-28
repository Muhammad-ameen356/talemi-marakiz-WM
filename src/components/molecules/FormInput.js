import { TextInput, StyleSheet } from "react-native";
import { useController } from "react-hook-form";
import { theme } from "utils";
import { Text } from "components/atoms";
import { fontName } from "constants";

const styles = StyleSheet.create({
  input: {
    borderBottomWidth: 1,
    paddingHorizontal: 5,
    borderColor: theme.colors.colorPrimary,
    writingDirection: "rtl",
    fontFamily: fontName,
    fontSize: 16,
  },
  inputErr: {
    borderBottomWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderColor: "red",
    writingDirection: "rtl",
  },
});

const FormInput = ({
  name = "input",
  control,
  errors,
  defaultValue = "",
  rules = {},
  placeholder = "",
  inputErrStyle = styles.inputErr,
  inputStyle = styles.input,
  functionAB,
  ...rest
}) => {
  const { field } = useController({
    control,
    defaultValue,
    name,
    rules,
  });

  return (
    <>
      <TextInput
        value={field.value}
        placeholder={placeholder}
        onChangeText={field.onChange}
        style={errors[name] ? inputErrStyle : inputStyle}
        {...rest}
      />
      {errors[name]?.message && <Text>{errors[name]?.message}</Text>}
    </>
  );
};

export default FormInput;
