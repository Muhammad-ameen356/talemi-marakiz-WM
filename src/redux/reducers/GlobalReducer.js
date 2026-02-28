import { createSlice } from "@reduxjs/toolkit";

let abortControllers = {};

const INITIAL_STATE = {
  isLoading: false,
  showAPICancelButton: false,
  abortRequestIds: [],
  progress: {},
};

const GlobalReducer = createSlice({
  name: "globalReducer",
  initialState: INITIAL_STATE,
  reducers: {
    startLoading: (state) => {
      state.isLoading = true;
    },

    stopLoading: (state) => {
      state.isLoading = false;
    },

    setProgress: (
      state,
      { payload: { progressLoaded = null, progressTotal = null, name = null } }
    ) => {
      state.progress = { ...state.progress, progressLoaded, progressTotal, name };
    },

    // Register controller with requestID like an object {"requestID": controller}
    // Due to serialization issues i put the controller in global Object variable
    registerAbortControllerWithID: (state, { payload }) => {
      const { requestId, controller } = payload;
      abortControllers[requestId] = controller; // Store in the global object
      state.abortRequestIds.push(requestId);
      state.showAPICancelButton = true;
    },

    handleProgress: (state) => {
      state.progress = {};
    },

    // Function for aborting single request through id
    abortRequestWithID: (state, { payload }) => {
      const { requestId } = payload;
      if (abortControllers[requestId]) {
        abortControllers[requestId].abort();
        delete abortControllers[requestId];
        state.abortRequestIds = state.abortRequestIds.filter((id) => id !== requestId);
      }
      state.showAPICancelButton = false;
    },

    // Function for aborting all requests (Mostly we use this)
    abortAllRequests: (state) => {
      state.abortRequestIds.forEach((requestId) => {
        if (abortControllers[requestId]) {
          abortControllers[requestId].abort();
          delete abortControllers[requestId];
        }
      });
      state.abortRequestIds = [];
      state.showAPICancelButton = false;
    },

    // Function for clearing state of abort controllers
    resetAbortControllerInstancesStates: (state) => {
      state.abortRequestIds = [];
      state.showAPICancelButton = false;
      abortControllers = {};
    },
  },
  extraReducers: () => {},
});

const {
  startLoading,
  stopLoading,
  setProgress,
  handleProgress,
  registerAbortControllerWithID,
  abortRequestWithID,
  abortAllRequests,
  resetAbortControllerInstancesStates,
} = GlobalReducer.actions;
export {
  startLoading,
  stopLoading,
  setProgress,
  handleProgress,
  registerAbortControllerWithID,
  abortRequestWithID,
  abortAllRequests,
  resetAbortControllerInstancesStates,
};

export default GlobalReducer.reducer;
