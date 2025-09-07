import React from "react";
import useTodoContext from "../hooks/useTodoContext";
import Button from "./Button";

const AddTodoForm = () => {
  const { todo, setToDo, addTodo } = useTodoContext();

  const handelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <form onSubmit={handelSubmit}>
      <h2 className="text-[#231d15] text-[16px] font-medium">Add todo</h2>
      <input
        type="text"
        autoFocus
        className="h-[45px] w-full border-[1px] border-[rgba(0,0,0,0.12)] rounded-[5px] ml-[0] mr-[0] my-[9px] px-[16px] py-[0] text-[14px]"
        value={todo}
        onChange={(e) => setToDo(e.target.value)}
      />
      <Button buttonType="primary" onClick={addTodo}>
        Add to list
      </Button>
    </form>
  );
};

export default AddTodoForm;
