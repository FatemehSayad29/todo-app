import { useContext } from "react";
import TodosContext from "../context/TodoContext";

const useTodoContext = () => {
  const context = useContext(TodosContext);
  if (!context) {
    throw new Error(
      "TodosContext must be used within a TodosContextProvider component"
    );
  }
  return context;
};

export default useTodoContext;
