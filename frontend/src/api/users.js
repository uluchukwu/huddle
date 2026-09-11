import { apiRequest } from "./client";

export const getUsers = () => {
  return apiRequest("/users", {
    requiresAuth: true,
  });
};