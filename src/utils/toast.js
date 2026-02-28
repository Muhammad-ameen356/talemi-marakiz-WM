import { Toast, Box, Text } from "components";

const toast = {
  showToast: (message, options = {}) => {
    const { backgroundColor = "colorBasic", duration = 4000 } = options;

    Toast.show({
      render: () => (
        <Box bg={backgroundColor} px="4" py="2" rounded="md" mb={2} style={{ zIndex: 999 }}>
          <Text color="white">{message}</Text>
        </Box>
      ),
      duration,
      type: "warning",
    });
  },
};

export default toast;
