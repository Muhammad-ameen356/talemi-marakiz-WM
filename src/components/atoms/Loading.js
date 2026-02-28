import { View, Image, StyleSheet, SafeAreaView } from "react-native";
import { imagesForSource } from "constants";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  innerContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 250, // Adjust the size of your image
    height: 250, // Adjust the size of your image
    resizeMode: "contain", // Ensure the image fits within the given width/height
  },
});

const LoadingScreen = () => (
  <SafeAreaView style={styles.container}>
    <View style={styles.innerContainer}>
      <Image source={imagesForSource.baitussalamLogo} style={styles.image} />
    </View>
  </SafeAreaView>
);

export default LoadingScreen;
