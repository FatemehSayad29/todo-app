// import { useRef } from "react";
import { useAuth } from "../context/AuthContext";
import useTodoContext from "../hooks/useTodoContext";
import DeleteButton from "./DeleteButton";
import EditButton from "./EditButton";
// import InfiniteScroll from "react-infinite-scroll-component";

const ToDoList = () => {
  const { toDoList, toggleComplete } = useTodoContext();

  const { user } = useAuth();

  const userTodos = toDoList.filter((todo) => todo.userId === user?.id);

  return (
    <div className="col-[1/2] row-[2/3] bg-[#fff]">
      <div
        id="scrollableDiv"
        className="h-[70vh] overflow-auto [scrollbar-width:thin]"
      >
        {/* <InfiniteScroll
          dataLength={toDoList.length}
          next={loadMoreTodo}
          hasMore={hasMore}
          loader={null}
          scrollableTarget="scrollableDiv"
        > */}
        <ul>
          {userTodos.length === 0 ? (
            <li className="flex justify-center items-center font-semibold mt-8">
              Start by adding some todo
            </li>
          ) : null}
          {userTodos.map((todo) => (
            <li
              className="flex justify-between items-center px-8 h-[50px] text-[14px] cursor-pointer border-b border-b-gray-100"
              key={todo.id}
            >
              <span
                className={`${
                  todo.completed ? "line-through text-gray-400" : ""
                }`}
                onClick={() => toggleComplete(todo.id)}
              >
                {/* <span className="text-amber-700">{todo.id} - </span> */}
                {todo.title}
              </span>
              <span className="flex gap-x-2">
                <DeleteButton id={todo.id} />
                <EditButton id={todo.id} />
              </span>
            </li>
          ))}
        </ul>
        {/* </InfiniteScroll> */}
      </div>

      {/* {hasMore && toDoList.length > 0 &&(
        <div className="flex justify-center items-center my-5">
          <button
            className="text-amber-700 text-lg px-4 py-2 rounded-md hover:bg-amber-50 transition cursor-pointer"
            onClick={loadMoreTodo}
          >
            ⬇️ Load More
          </button>
        </div>
      )} */}
    </div>
  );
};

export default ToDoList;
