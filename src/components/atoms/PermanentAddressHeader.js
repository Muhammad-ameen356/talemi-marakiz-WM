import { Stack, Text } from "components";

const PermanentAddressHeader = ({ item }) => (
  <Stack backgroundColor="colorPrimary" flexDirection="row" justifyContent="center" width="100%">
    <Text style={{ fontSize: 14, color: "white" }}>{item}</Text>
  </Stack>
);

export default PermanentAddressHeader;
