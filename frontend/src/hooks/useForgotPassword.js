import { useMutation } from "@tanstack/react-query";
import { requestPasswordReset } from "../api/auth";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: requestPasswordReset,
  });
};
