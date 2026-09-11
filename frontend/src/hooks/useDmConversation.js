import { useQuery } from "@tanstack/react-query";
import { dmConversation } from "../api/sendDm";

export const useDmConversation = (userId) => {
  return useQuery({
    queryKey: ["conversation", userId],
    queryFn: () => dmConversation(userId),
    enabled: !!userId,
    refetchInterval: 3000,
  });
};
