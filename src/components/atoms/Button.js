import { Button as NativeBaseButton } from "native-base";
import { Icon } from "components";
import { PropTypes } from "prop-types";
import _isEmpty from "lodash/isEmpty";
import { fontName } from "constants";

const Button = ({
  children,
  onPress,
  size,
  variant,
  isLoading,
  isDisabled,
  buttonIconProps,
  additionalProps,
  style,
  textColor,
  textSize,
  textBold,
  buttonColor,
  ...rest
}) => (
  <NativeBaseButton
    onPress={onPress}
    size={size}
    variant={variant}
    isLoading={isLoading}
    isDisabled={isDisabled}
    backgroundColor={buttonColor}
    style={style}
    _text={{ color: textColor, fontSize: textSize, bold: textBold, fontFamily: fontName }}
    endIcon={!_isEmpty(buttonIconProps) && <Icon {...buttonIconProps} />}
    {...additionalProps}
    {...rest}
  >
    {children}
  </NativeBaseButton>
);

Button.defaultProps = {
  onPress: () => {},
  size: "xs",
  variant: "outline",
  textColor: "black",
  textSize: "lg",
  textBold: true,
  isLoading: false,
  isDisabled: false,
  buttonIconProps: {},
  additionalProps: {},
  style: {},
  buttonColor: "colorBasic",
};
Button.propTypes = {
  onPress: PropTypes.func,
  children: PropTypes.node.isRequired,
  size: PropTypes.string,
  buttonColor: PropTypes.string,
  variant: PropTypes.string,
  textColor: PropTypes.string,
  textSize: PropTypes.string,
  textBold: PropTypes.bool,
  isLoading: PropTypes.bool,
  isDisabled: PropTypes.bool,
  buttonIconProps: PropTypes.shape({}),
  additionalProps: PropTypes.shape({}),
  style: PropTypes.shape({}),
};

export default Button;
