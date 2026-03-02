import { StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";
import MapView, { Marker } from "react-native-maps";

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

const MarakizMapScreen = ({ route }) => {
  const { madarisWithTehsil, madaris } = useSelector((state) => state.masterData);
  const madarssaArray = route.params
    ? madarisWithTehsil.filter((item) => item.tehsilId === route.params)
    : madaris;

    console.log(route.params, "route.params");

  return (
    <View style={styles.container}>
      <MapView style={styles.map}>
        {madarssaArray.map(({ lat, lng, locationLabel, id }) => {
          let tehsilAndZila = "";

          if (locationLabel) {
            const splitText = locationLabel.split("<-");
            if (splitText.length > 1) {
              tehsilAndZila = `${splitText[splitText.length - 2]} <- ${
                splitText[splitText.length - 1]
              }`;
            }
          }

          return (
            <Marker
              key={id}
              coordinate={{ latitude: Number(lat), longitude: Number(lng) }}
              title={tehsilAndZila}
              opacity={1}
            />
          );
        })}
      </MapView>
    </View>
  );
};
export default MarakizMapScreen;
