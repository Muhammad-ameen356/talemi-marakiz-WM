import FormInput from "./FormInput";

const DynamicField = ({ inputData }) => {
  const componentType = {
    FormInput,
  };

  return inputData.map((item) => {
    const GenericComponent = componentType[item?.component] || FormInput;
    return (
      <GenericComponent
        name={item?.name}
        control={item?.control}
        defaultValue={item?.defaultValue}
        rules={item?.rules}
        label={item?.label}
        placeholder={item?.placeholder}
        {...item}
      />
    );
  });
};

export default DynamicField;
