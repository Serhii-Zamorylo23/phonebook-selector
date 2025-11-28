import './App.css';
import NewContact from './Components/NewContact';
import Contacts from './Components/Contacts';
import Filter from './Components/Filter.jsx';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Load } from './redux/homebookSlice.js';
const App=()=>{
  const dispatch=useDispatch()
  useEffect(() => {
    const contactsItem = JSON.parse(localStorage.getItem("Contacts")) || [];
    dispatch(Load(contactsItem))
  }, [dispatch]);
  const contacts=useSelector(state => state.contacts)
  useEffect(()=>{
    localStorage.setItem("Contacts",JSON.stringify(contacts))
  },[contacts])
  return(
    <>
      <h2>Phonebook</h2>
      <NewContact/>
      <h2>Contacts</h2>
      <Filter/>
      <Contacts /> 
      </>
  )
}
export default App;