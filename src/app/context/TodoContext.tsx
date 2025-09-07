
import { createContext } from "react";
import { TodosContextType } from "../lib/type";

const TodoContext = createContext<TodosContextType | null>(null);
export default TodoContext;
