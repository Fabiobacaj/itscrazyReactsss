import { APRI_MODAL, CHIUDI_MODAL } from "./actions";
const reducer = (state, action) => {
  console.log(state, action);
  if (action.type === "PREMO_BOTTONE") {
    console.log("bottone premuto");
  }
  if (action.type === APRI_MODAL) {
    return {
      ...state,
      isModalOpen: true,
    };
  }
  if (action.type === CHIUDI_MODAL) {
    return {
      ...state,
      isModalOpen: false,
      modalContent: action.payload,
    };
  }
  return state;
};

export default reducer;
