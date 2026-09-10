import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../api/auth";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
},
  });
};