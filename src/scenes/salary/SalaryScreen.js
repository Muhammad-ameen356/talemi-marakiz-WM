import { SALARY_DATA_KEY } from "__fixtures__";
import { CommonColumn, TableHeader } from "components";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, SafeAreaView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { getSalaryById } from "redux/actions";

const SalaryScreen = () => {
  const { t } = useTranslation();

  const { salaryData } = useSelector((state) => state.salary);
  const { userData } = useSelector((state) => state.user);

  const dispatch = useDispatch();

  const id = `/${userData?.data?.id}`;

  const salaryHeadingArr = [t("number"), t("month"), t("category")];

  useEffect(() => {
    dispatch(getSalaryById({ id }));
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TableHeader headingArray={salaryHeadingArr} />
      <FlatList
        data={salaryData}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <CommonColumn keys={SALARY_DATA_KEY} itemIndex={index + 1} item={item} />
        )}
      />
    </SafeAreaView>
  );
};

export default SalaryScreen;
