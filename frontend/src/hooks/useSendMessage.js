import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendMessage } from "../api/messages";

export const useSendMessage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ channelId, text }) => sendMessage(channelId, { text }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", variables.channelId],
      });
    },
  });
};
