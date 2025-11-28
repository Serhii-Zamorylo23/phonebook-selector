import {createSelector} from "@reduxjs/toolkit";


const contacts = state => state.contacts;
const filter  =state => state.filter;
export const visibleContactsSelector = createSelector(
    [contacts,filter], (contact,valueFilter) => {

        return (contact || []).filter((contact) =>
            contact.name?.toLowerCase().includes((valueFilter || "").toLowerCase())
        );
    }
)