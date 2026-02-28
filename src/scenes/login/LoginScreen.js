import { imagesForSource } from "constants";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TextInput, View } from "react-native";
import { userLogin } from "redux/actions";
import { Text, Button, Center, Box, Image } from "components";
import { subscribeTopicForNotification, wp } from "utils";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";

const LoginScreen = () => {
  const { isLoading } = useSelector((state) => state.user);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isDisable, setIsDisable] = useState(true);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const onLogin = () => {
    const data = { username, password };
    dispatch(userLogin({ data }))
      .unwrap()
      .then(async (result) => {
        subscribeTopicForNotification(result);
      });
  };

  const onInput = () => {
    if (username === "") {
      setIsDisable(true);
    } else if (password === "") {
      setIsDisable(true);
    } else {
      setIsDisable(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Center>
        <Image source={imagesForSource.baitussalamLogo} alt="Logo" style={styles.logo} />
      </Center>
      <View style={styles.inputContainer}>
        <View style={styles.inputWithLabel}>
          <Text>{t("username")}</Text>
          <TextInput
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              onInput({ userName: text });
            }}
            style={styles.input}
          />
        </View>

        <View style={styles.inputWithLabel}>
          <Text>{t("password")}</Text>
          <TextInput
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              onInput({ password: text });
            }}
            secureTextEntry
            style={styles.input}
          />
        </View>
      </View>
      <Box mt={5} mr={3} alignItems="flex-end">
        <Button
          text={t("login")}
          onPress={onLogin}
          isLoading={isLoading}
          borderRadius={0}
          style={{ width: wp(22) }}
          buttonColor="#eeeeee"
          isDisabled={isDisable}
        >
          <Text>{t("login")}</Text>
        </Button>
      </Box>
    </SafeAreaView>
  );
};

export default LoginScreen;
