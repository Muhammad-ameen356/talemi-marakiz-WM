import { Input as NativeBaseInput } from "native-base";
import { PropTypes } from "prop-types";

const Input = ({ value, onChangeText, variant, size, placeholder, w, textAlign, ...rest }) => (
  <NativeBaseInput
    textAlign={textAlign}
    value={value}
    onChangeText={onChangeText}
    variant={variant}
    size={size}
    placeholder={placeholder}
    w={w}
    {...rest}
  />
);

Input.defaultProps = {
  value: "",
  textAlign: "right",
  onChangeText: () => {},
  variant: "outline",
  size: "xl",
  placeholder: "",
  w: "100%",
  additionalProps: {},
  style: {},
};
Input.propTypes = {
  value: PropTypes.string,
  textAlign: PropTypes.string,
  onChangeText: PropTypes.func,
  variant: PropTypes.string,
  size: PropTypes.string,
  placeholder: PropTypes.string,
  w: PropTypes.string,
  additionalProps: PropTypes.shape({}),
  style: PropTypes.shape({}),
};

export default Input;
