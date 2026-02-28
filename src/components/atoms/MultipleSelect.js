import { MultiSelect } from "react-native-element-dropdown";

const MultipleSelect = ({ data, value, onChange, ...rest }) => (
  <MultiSelect
    data={data}
    labelField="label"
    valueField="value"
    placeholder="Select item"
    searchPlaceholder="تلاش کریں"
    value={value}
    inside
    onChange={onChange}
    {...rest}
  />
);
export default MultipleSelect;
