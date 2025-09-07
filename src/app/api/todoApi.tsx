import { todo } from "../lib/type";

const fetchTodoApi = async (
  start: number,
  limit: number
): Promise<todo[] | null> => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos?_start=${start}&_limit=${limit}`
    );
    if (!response.ok) throw new Error("Failed fetching data");
    const result = await response.json();
    return result;
  } catch (error) {
    console.log("error in fetching data", error);
    return null;
  }
};

export default fetchTodoApi;
