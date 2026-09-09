import { useQuery } from "@tanstack/react-query";
import { getMessages } from "../api/messages";

export const useMessages = (channelId) => {
  return useQuery({
    queryKey: ["messages", channelId],
    queryFn: () => getMessages(channelId),
    enabled: !!channelId,
    refetchInterval: 3000,
  });
};
