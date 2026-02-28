export const ACTION_TYPES = {
  SET_INPUT: "SET_INPUT",
};
export const INITIAL_STATE = {
  name: "",
  fatherName: "",
  doj: "",
  dob: "",
  fathernic: "",
  classId: "",
  shiftId: "",
  permaddress: "",
  guardianname: "",
  guardianrelation: "",
  guardiannic: "",
  gardiannumber: "",
  status: "",
};

export const StudentReducer = (state = INITIAL_STATE, action) => {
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
