import { fontName } from "constants";
import { Text as NativeBaseText } from "native-base";
import { PropTypes } from "prop-types";

const Text = ({ children, fontSize, ...rest }) => (
  <NativeBaseText fontFamily={fontName} fontSize={fontSize} {...rest}>
    {children}
  </NativeBaseText>
);

Text.defaultProps = {
  fontSize: "xl",
};

Text.propTypes = {
  fontSize: PropTypes.string,
};

export default Text;
