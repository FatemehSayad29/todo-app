import useTodoContext from "../hooks/useTodoContext";

const Counter = () => {
  const { completedCount, totalCount } = useTodoContext();
  return (
    <p>
      <b>{completedCount}</b> / {totalCount} todos completed
    </p>
  );
};

export default Counter;
