import { useId } from "react";
import { Stack, Center, Text } from "components";
import { PropTypes } from "prop-types";
import { useTranslation } from "react-i18next";

const TableHeader = ({ headingArray, py }) => {
  const { t } = useTranslation();
  return (
    <Stack
      backgroundColor="colorBasic"
      flexDirection="row"
      justifyContent="center"
      width="100%"
      py={py}
    >
      {headingArray.map((item) => (
        <Center
          _text={{ fontSize: "md", fontWeight: "semibold" }}
          width={`${100 / headingArray.length}%`}
          key={useId()}
        >
          <Text>{t(item)}</Text>
        </Center>
      ))}
    </Stack>
  );
};
TableHeader.defaultProps = {
  headingArray: [],
  py: "3",
};
TableHeader.propTypes = {
  headingArray: PropTypes.arrayOf(PropTypes.string),
  py: PropTypes.string,
};

export default TableHeader;
