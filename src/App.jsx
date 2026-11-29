import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { decrement, increment } from "./redux/counterSlice";
import UserList from "./components/AsyncThunkProject/UserList";

function App() {

  return (
    <div>
      <UserList />
    </div>
  );
}

export default App;
