import axios from "axios";

const API_URL = "http://localhost:3001/users";
export const loginUser = async (identifier: string, password: string) => {
    const isEmail=identifier.includes("@")

  const res = await axios.get(
    `${API_URL}?${isEmail ? "email" : "username"}=${identifier}&password=${password}`
  );

  return res.data.length > 0 ? res.data[0] : null;
};

export const registerUser = async (
  email: string,
  username: string,
  password: string
) => {
  const res = await axios.post(API_URL, { email, username, password });
  return res.data;
};


export const checkUsernameExists = async (username: string) => {
  const res = await axios.get(`${API_URL}?username=${username}`);
  return res.data.length > 0;
};
