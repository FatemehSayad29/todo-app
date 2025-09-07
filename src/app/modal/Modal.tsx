import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

type ModalProps = {
  open: boolean;
  type: "Login" | "Register";
  onClose: () => void;
};

const Modal = ({ open, type, onClose }: ModalProps) => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { login, register } = useAuth();

  useEffect(() => {
    if (open) {
      setEmail("");
      setUsername("");
      setPassword("");
    }
  }, [open, type]);

  const handleSubmit = () => {
    if (type === "Login") {
      login(email, password);
    } else {
      register(email, username, password);
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{type === "Login" ? "Login" : "Register"}</DialogTitle>
      <DialogContent className="flex flex-col gap-4 w-lg !p-[10px]">
        {type === "Register" && (
          <TextField
            type="text"
            fullWidth
            label="Your full name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        )}
        <TextField
          type="email"
          fullWidth
          label="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          type="password"
          fullWidth
          label="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={onClose} className="!bg-[#efc390]">
          Close
        </Button>
        <Button onClick={handleSubmit} className="!bg-[#473a2b] !text-white">
          {type === "Login" ? "Login" : "Register"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Modal;
