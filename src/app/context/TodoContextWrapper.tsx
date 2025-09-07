"use client";
import React, { useState, useEffect } from "react";
import Loading from "../components/Loading";
import TodoProvider from "./TodoProvider";
import { AuthProvider } from "./AuthContext";

const TodoContextWrapper = ({ children }: { children: React.ReactNode }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      {!isLoaded && <Loading />}
      <AuthProvider>
        <TodoProvider>{children} </TodoProvider>
      </AuthProvider>
    </>
  );
};

export default TodoContextWrapper;
