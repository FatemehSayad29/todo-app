import { useAuth } from "../context/AuthContext";
import useTodoContext from "../hooks/useTodoContext";
import Modal from "../modal/Modal";
import AddTodoForm from "./AddTodoForm";
import Button from "./Button";

const Sidebar = () => {
  const { modalOpen, authType, handleOpen, handleClose } = useTodoContext();

  const { user, isAuthenticated, logout } = useAuth();
  return (
    <div className="col-[2/3] row-[2/3] bg-[#fffcf9] border-l border-l-gray-100 shadow-xs p-5 flex flex-col">
      {isAuthenticated ? (
        <>
          <AddTodoForm />
          <div className="mt-auto space-y-2">
            <Button buttonType="secondary" onClick={logout}>
              Log out {user?.username}
            </Button>
          </div>
        </>
      ) : (
        <>
          <AddTodoForm />
          <div className="mt-auto space-y-2">
            <Button buttonType="secondary" onClick={() => handleOpen("Login")}>
              Log in
            </Button>
            <Button
              buttonType="secondary"
              onClick={() => handleOpen("Register")}
            >
              Register
            </Button>
          </div>
        </>
      )}

      <Modal open={modalOpen} type={authType} onClose={handleClose} />
    </div>
  );
};

export default Sidebar;
