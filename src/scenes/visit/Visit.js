import { HeaderButton, TableHeader, TwoColInCenter } from "components";
import { FlatList, TouchableOpacity, SafeAreaView } from "react-native";
import { VISIT_HEADING_ARR } from "__fixtures__";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { updateFormData } from "redux/reducers";
import { visitsSendToMarkaz } from "redux/actions";
import { toast } from "utils";
import { t } from "i18next";

const Visit = ({ navigation }) => {
  const { madaris } = useSelector((state) => state.masterData);
  const { formData } = useSelector((state) => state.visit);
  const {
    userData: { data },
  } = useSelector((state) => state.user);

  const dispatch = useDispatch();

  const itemPressHandler = (item) => {
    navigation.navigate("school", {
      visitScreenItems: item,
    });
  };

  const onSubmit = async () => {
    if (formData.length > 0) {
      const unSendedData = formData.filter((el) => !el.isSend);

      if (unSendedData.length > 0) {
        dispatch(
          visitsSendToMarkaz({
            formData: unSendedData,
            userData: data,
          })
        )
          .unwrap()
          .then(() => {
            dispatch(updateFormData());
            toast.showToast(t("data_saved"));
          });
      } else {
        toast.showToast(t("no_new_visit_record"));
      }
    } else {
      toast.showToast(t("error_blank"));
    }
  };

  const sendTtoMarkazHeaderButton = () => <HeaderButton text="send_to_markaz" onPress={onSubmit} />;

  useEffect(() => {
    navigation.setOptions({ headerRight: sendTtoMarkazHeaderButton });
  }, [navigation, formData]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TableHeader headingArray={VISIT_HEADING_ARR} />
      <FlatList
        data={madaris}
        keyExtractor={(item, index) => `${item?.id}-${index}`}
        renderItem={({ item, index }) => {
          const formCount = formData.filter((formItem) => formItem?.madarsaData?.id === item?.id);
          return (
            <TouchableOpacity onPress={() => itemPressHandler(item)}>
              <TwoColInCenter item={{ ...item, visitCount: formCount?.length }} index={index} />
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Visit;
