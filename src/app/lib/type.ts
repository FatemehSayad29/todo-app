export type todo = {
  id: number;
  title: string;
  completed: boolean;
  userId: string;
};

export type AuthType = "Login" | "Register";

export type TodosContextType = {
  todo: string;
  setToDo: (value: string) => void;
  toDoList: todo[];
  setToDoList: (list: todo[]) => void;
  editedToDoId: number | null;
  setEditedTodoId: (id: number | null) => void;
  addTodo: () => void;
  toggleComplete: (id: number) => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number) => void;
  totalCount: number;
  completedCount: number;
  modalOpen: boolean;
  authType: AuthType;
  handleOpen: (type: AuthType) => void;
  handleClose: () => void;
};

export type User = {
  username: string;
  password: string;
  email: string;
  id: string;
};

export type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => void;
  register: (email: string, username: string, password: string) => void;
  logout: () => void;
};
