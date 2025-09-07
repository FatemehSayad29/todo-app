"use client";
import Header from "../components/Heaedr";
import Footer from "../components/Footer";
import ToDoList from "../components/ToDoList";
import Sidebar from "../components/Sidebar";
import TodoContextWrapper from "../context/TodoContextWrapper";
import { ToastContainer } from "react-toastify";

const MyPage = () => {
  return (
    <TodoContextWrapper>
      <div className="bg-[#f1d4b3] min-h-screen flex flex-col justify-center items-center w-full ">
        <main className="relative w-full max-w-4xl shadow-[0_4px_4px_rgb(0,0,0,0.08)] h-[636px] bg-[#fff] rounded-[8px] overflow-hidden grid grid-cols-[7fr_4fr] grid-rows-[59px_1fr]">
          <Header />
          <ToDoList />
          <Sidebar />
          <ToastContainer position="top-right" />
        </main>
        <Footer />
      </div>
    </TodoContextWrapper>
  );
};

export default MyPage;
