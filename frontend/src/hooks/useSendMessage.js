import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendMessage } from "../api/messages";

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ channelId, text }) => sendMessage(channelId, { text }),

    onMutate: async ({ channelId, text }) => {
      await queryClient.cancelQueries({
        queryKey: ["messages", channelId],
      });

      const previousMessages = queryClient.getQueryData([
        "messages",
        channelId,
      ]);

      const user = JSON.parse(localStorage.getItem("user") || "null");

      const optimisticMessage = {
        id: `temp-${Date.now()}`,
        senderId: user?.id,
        senderName: user?.name || "You",
        text,
        createdAt: new Date().toISOString(),
      };

      queryClient.setQueryData(
        ["messages", channelId],
        (oldMessages = []) => [...oldMessages, optimisticMessage]
      );

      return { previousMessages, channelId };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousMessages !== undefined) {
        queryClient.setQueryData(
          ["messages", context.channelId],
          context.previousMessages
        );
      }
    },

    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", variables.channelId],
      });
    },
  });
};