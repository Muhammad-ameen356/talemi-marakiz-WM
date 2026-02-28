import { View, Image, Text, StyleSheet } from "react-native";
import styled from "styled-components/native";
import { useTranslation } from "react-i18next";
import { hp, theme, wp } from "utils";
import { imagesForSource, fontName } from "constants";
import { Button } from "components";

const styles = StyleSheet.create({
  appName: {
    fontFamily: fontName,
    color: theme.colors.black,
    fontSize: 24,
    padding: 4,
  },
});

const SplashScreen = ({ navigation }) => {
  const { t } = useTranslation();

  const Container = styled(View)`
    position: absolute;
    top: ${hp(4)}px;
    bottom: 0;
    right: 0;
    left: 0;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding-horizontal: ${wp(5)}px;
  `;

  const Logo = styled(Image).attrs(() => ({
    style: {
      width: wp(8),
      height: hp(8),
    },
    resizeMode: "cover",
  }))``;

  return (
    <Container>
      <View style={{ alignItems: "center" }}>
        <Logo resizeMode="cover" source={imagesForSource.baitussalamLogo} />
        <Text style={styles.appName}>{t("app_name")}</Text>
      </View>
      <Button
        onPress={() => navigation.navigate("LoginScreen")}
        textColor="black"
        buttonColor="colorLowBasic"
        style={{ width: wp(40) }}
        textBold={null}
        textSize="22"
      >
        {t("get_started")}
      </Button>
    </Container>
  );
};

export default SplashScreen;
