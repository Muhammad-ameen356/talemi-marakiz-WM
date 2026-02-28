import AsyncStorage from "@react-native-async-storage/async-storage";

const useAsyncStorage = () => {
  const getItem = async (key) => {
    try {
      const storedValue = await AsyncStorage.getItem(key);
      if (!storedValue) {
        return null;
      }
      return storedValue;
    } catch (error) {
      return error;
    }
  };

  const setItem = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, value);
      return true;
    } catch (error) {
      return error;
    }
  };

  const removeItem = async (key) => {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      return error;
    }
  };

  const clearStorage = async () => {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      return error;
    }
  };

  return {
    getItem,
    setItem,
    removeItem,
    clearStorage,
  };
};

export default useAsyncStorage;
