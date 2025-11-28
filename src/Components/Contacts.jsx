import { useDispatch, useSelector } from "react-redux";
import { Delete } from "../redux/homebookSlice";
import styled from "styled-components";
import {visibleContactsSelector} from "../redux/selectors/visibleContactsSelector";
const List = styled.ul`
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  list-style: none;
`;
const Button = styled.button`
  transition-duration: 0.3s;
  margin-left: 10px;
  &:hover {
    transition-duration: 0.5s;
    background: #a02c2c;
    color: white;
    border: none;
  }
`;
const Contacts = () => {
  const visibleContacts = useSelector(visibleContactsSelector);
  const dispatch = useDispatch();
  const contactId = (event) => {
    dispatch(Delete(event.target.id));
  };

  return (
    <>
      <List>
        {visibleContacts.map((contact) => (
          <li id={contact.id}>
            {contact.name} : {contact.telephone}
            <Button id={contact.id} onClick={contactId}>
              Delete
            </Button>
          </li>
        ))}
      </List>
    </>
  );
};

export default Contacts;
