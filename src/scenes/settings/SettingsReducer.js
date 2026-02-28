export const ACTION_TYPES = {
  SET_INPUT: "SET_INPUT",
};
export const INITIAL_STATE = {
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
  isModalVisible: false,
  keyboardOpen: false,
  token: "",
};

export const SettingsReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_INPUT:
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};
