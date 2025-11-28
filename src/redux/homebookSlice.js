import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";
const InitState = {
  contacts: [],
  filter: "",
};
const phonebookSlice = createSlice({
  name: "Phonebook",
  initialState: InitState,
  reducers: {
    Add(state, action) {
      return {
        ...state,
        contacts: [
          ...state.contacts,
          {
            id: nanoid(),
            name: action.payload.name,
            telephone: action.payload.telephone,
          },
        ],
      };
    },
    Delete(state, action) {
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => contact.id !== action.payload
        ),
      };
    },
    FilterAction(state, action) {
      return { ...state, filter: action.payload };
    },
    Load(state, action) {
      return {
        ...state,
        contacts: action.payload,
      };
    },
  },
});

export const { Add, Delete, FilterAction, Load } = phonebookSlice.actions;

export const phonebookReducer = phonebookSlice.reducer;
