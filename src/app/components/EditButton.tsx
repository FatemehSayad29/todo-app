import useTodoContext from "../hooks/useTodoContext";

const EditButton = ({ id }: { id: number }) => {
  const { editTodo } = useTodoContext();
  return (
    <button className="cursor-pointer" onClick={() => editTodo(id)}>
      ✏️
    </button>
  );
};

export default EditButton;
