"use clinet";

import React, { useEffect, useState } from "react";
import TodoContext from "./TodoContext";
import { AuthType, todo, TodosContextType } from "../lib/type";
import { useAuth } from "./AuthContext";
import { toast } from "react-toastify";
// import fetchTodoApi from "../api/todoApi";

const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todo, setToDo] = useState<string>("");
  const [toDoList, setToDoList] = useState<todo[]>([]);
  const [editedToDoId, setEditedTodoId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [authType, setAuthType] = useState<AuthType>("Login");
  const { user, isAuthenticated } = useAuth();
  // const [start, setStart] = useState<number>(0);
  // const [hasMore, setHasMore] = useState<boolean>(true);

  // const limit = 10;

  const handleOpen = (type: AuthType) => {
    setAuthType(type);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`items-${user.id}`);
      if (saved) {
        try {
          setToDoList(JSON.parse(saved));
        } catch {
          setToDoList([]);
        }
      } else {
        setToDoList([]);
      }
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`items-${user.id}`, JSON.stringify(toDoList));
    }
  }, [toDoList, user]);

  // useEffect(() => {
  //   const loadTodo = async () => {
  //     const data = await fetchTodoApi(start, limit);
  //     if (data && data.length > 0) {
  //       setToDoList(data);
  //       setStart(start + limit);
  //     } else {
  //       setHasMore(false);
  //     }
  //   };
  //   loadTodo();
  // }, []);

  // const loadMoreTodo = async () => {
  //   const data = await fetchTodoApi(start, limit);
  //   if (data && data.length > 0) {
  //     setToDoList((prev) => [...prev, ...data]);
  //     setStart((prevStart) => prevStart + limit);
  //   } else {
  //     setHasMore(false);
  //   }
  // };

  useEffect(() => {
    if (!isAuthenticated) {
      setToDoList([]);
    }
  }, [isAuthenticated]);

  const addTodo = () => {
    if (!isAuthenticated || !user) {
      toast.error("Please login to add todos");
      return;
    }

    if (todo.trim() === "") return;

    if (editedToDoId) {
      const editedList = toDoList.map((item) =>
        item.id === editedToDoId ? { ...item, title: todo } : item
      );
      setToDoList(editedList);
      setEditedTodoId(null);
    } else {
      const newTodo: todo = {
        id: Date.now(),
        title: todo,
        completed: false,
        userId: user.id,
      };
      setToDoList([...toDoList, newTodo]);
    }
    setToDo("");
  };

  const toggleComplete = (id: number) => {
    const updated = toDoList.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );

    setToDoList(updated);
  };

  const deleteTodo = (id: number) => {
    const updatedList = toDoList.filter((item) => item.id !== id);
    setToDoList(updatedList);
  };

  const editTodo = (id: number) => {
    const toEdit = toDoList.find((item) => item.id === id);
    if (!toEdit) return;
    setToDo(toEdit.title);
    setEditedTodoId(id);
  };

  const totalCount = toDoList.length;
  const completedCount = toDoList.filter((item) => item.completed).length;

  const contextvalue: TodosContextType = {
    todo,
    setToDo,
    toDoList,
    setToDoList,
    editedToDoId,
    setEditedTodoId,
    addTodo,
    toggleComplete,
    deleteTodo,
    editTodo,
    totalCount,
    completedCount,
    modalOpen,
    authType,
    handleOpen,
    handleClose,
  };

  return (
    <TodoContext.Provider value={contextvalue}>{children}</TodoContext.Provider>
  );
};

export default TodoProvider;
