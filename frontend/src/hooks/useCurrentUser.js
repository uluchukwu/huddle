import { useQuery } from "@tanstack/react-query";
import { currentUser } from "../api/auth";

export const useCurrentUser = () => {
  const token = localStorage.getItem("token");
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: currentUser,
    enabled: !!token,
  });
};
