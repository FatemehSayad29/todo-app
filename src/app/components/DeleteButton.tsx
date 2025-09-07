import useTodoContext from "../hooks/useTodoContext";

const DeleteButton = ({ id }: { id: number }) => {
  const { deleteTodo } = useTodoContext();
  return (
    <button onClick={() => deleteTodo(id)} className="cursor-pointer">
      ❌
    </button>
  );
};

export default DeleteButton;
