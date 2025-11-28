import { useDispatch } from "react-redux";
import { FilterAction } from "../redux/homebookSlice";
const Filter = () => {
  const dispatch = useDispatch();
  const filterValue = (event) => {
    dispatch(FilterAction(event.target.value));
  };
  return (
    <>
      <p>Find contacts by name</p>
      <input type="text" onChange={filterValue} />
    </>
  );
};
export default Filter;
