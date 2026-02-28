import { fontName } from "constants";
import { Text, View } from "react-native";

const AlertBox = ({ title = "No Title" }) => (
  <View
    style={{
      width: "100%",
      height: "3.5%",
      backgroundColor: "#1d9fa3",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Text style={{ fontFamily: fontName, fontSize: 14, color: "white" }}>{title}</Text>
  </View>
);

export default AlertBox;
