import { View } from "native-base";
import { useController } from "react-hook-form";

const BlankInput = ({
  name = "input",
  control,
  errors,
  defaultValue = "",
  rules = {},
  ...rest
}) => {
  const { field } = useController({
    control,
    defaultValue,
    name,
    rules,
  });
  return <View value={field.value} {...rest} />;
};

export default BlankInput;
