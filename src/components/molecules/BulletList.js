import { View, Text, Image } from "components";
import { PropTypes } from "prop-types";
import { theme, wp } from "utils";

const BulletList = ({
  list = [],
  imagesAfterIndex = {},
  styles = {},
  bulletStyles = {},
  textStyles = {},
}) =>
  list.map((point, index) => (
    <View style={{ flexDirection: "column" }}>
      <View style={[{ marginTop: 5 }, styles]}>
        <Text style={[{ paddingTop: 1 }, bulletStyles]}>{"\u2022"}</Text>
        <Text style={[{ paddingHorizontal: 5 }, textStyles]}>{point}</Text>
      </View>
      <View style={{ alignItems: "center" }}>
        {imagesAfterIndex[index]?.map((image, i) => (
          <Image
            alt={`image ${i + 1} for bullet point ${index + 1}`}
            source={image}
            style={{
              borderWidth: 1,
              borderColor: theme.colors.colorLowBasic,
              width: wp(40),
              height: wp(40),
            }}
          />
        ))}
      </View>
    </View>
  ));

BulletList.propTypes = {
  list: PropTypes.arrayOf(PropTypes.string),
};

export default BulletList;
