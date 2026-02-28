import { configureStore } from "@reduxjs/toolkit";
import {
  createMigrate,
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { YEAR_M_D_FORMAT } from "constants";
import moment from "moment";
import rootReducer from "./root.reducer";
import { version } from "../../../package.json";
import database from "database";

const migrations = {
  1: async (state) => {
    const loginDate = await AsyncStorage.getItem("loginDate");

    const updatedExamMarks = { ...state.examMarks };
    delete updatedExamMarks.apiController;
    delete updatedExamMarks.error;

    const updatedMasterData = { ...state.masterData };
    delete updatedMasterData.apiController;
    delete updatedMasterData.error;
    delete updatedMasterData.progress;

    const updatedVisit = { ...state.visit };
    delete updatedVisit.apiController;

    const updatedAppUpdate = { ...state.appUpdate };
    delete updatedAppUpdate.error;

    return {
      ...state,
      user: {
        ...state.user,
        loginDate: loginDate || moment().format(YEAR_M_D_FORMAT), // Add a default field if missing
      },
      examMarks: updatedExamMarks,
      masterData: updatedMasterData,
      visit: updatedVisit,
      appUpdate: { ...updatedAppUpdate, appVersion: version },
    };
  },
};

const persistConfig = {
  version: "1",
  key: "root",
  storage: AsyncStorage,
  whitelist: ["user", "visit", "attendance", "examMarks", "masterData", "lesson", "appUpdate"],
  blacklist: ["global"],
  timeout: 20000, // 20 seconds
  migrate: createMigrate(migrations, { debug: true }),
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: {
          database,
        },
      },
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
      immutableCheck: false,
    }),
});

export default store;
