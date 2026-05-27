import users from "../mock/users.json";
import { fakeFetch } from "../api/fakeApi";

export const getUsers = async () => {

  const savedUsers =
    JSON.parse(localStorage.getItem("users")) || [];
console.log(savedUsers);
  const allUsers = [
    ...users,
    ...savedUsers
  ];

  const response =
    await fakeFetch(allUsers);

  return response;
};