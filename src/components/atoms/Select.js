import { PropTypes } from "prop-types";
import { Select as NativeBaseSelect } from "native-base";
import { useTranslation } from "react-i18next";
import { fontName } from "constants";

const Select = ({ optionList, labelKey, valueKey, idKey, ...rest }) => {
  const { t } = useTranslation();
  return (
    <NativeBaseSelect {...rest}>
      {optionList.map((item) => (
        <NativeBaseSelect.Item
          _text={{ fontFamily: fontName, fontSize: 20 }}
          key={item[idKey]}
          label={t(item[labelKey])}
          value={item[valueKey]}
        />
      ))}
    </NativeBaseSelect>
  );
};

Select.defaultProps = {
  optionList: [{}],
  labelKey: "",
  valueKey: "",
  idKey: "id",
  rest: {},
};
Select.propTypes = {
  optionList: PropTypes.arrayOf(PropTypes.shape({})),
  labelKey: PropTypes.string,
  valueKey: PropTypes.string,
  idKey: PropTypes.string,
  rest: PropTypes.shape({}),
};

export default Select;
