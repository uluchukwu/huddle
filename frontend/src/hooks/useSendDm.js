import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendDm } from "../api/sendDm";

export const useSendDm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, text }) => sendDm(userId, { text }),

    onMutate: async ({ userId, text }) => {
      await queryClient.cancelQueries({
        queryKey: ["conversation", userId],
      });

      const previousMessages = queryClient.getQueryData([
        "conversation",
        userId,
      ]);

      const user = JSON.parse(localStorage.getItem("user") || "null");

      const optimisticMessage = {
        id: `temp-${Date.now()}`,
        senderId: user?.id,
        recipientId: userId,
        text,
        createdAt: new Date().toISOString(),
      };

      queryClient.setQueryData(
        ["conversation", userId],
        (oldMessages = []) => [...oldMessages, optimisticMessage]
      );

      return { previousMessages, userId };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousMessages !== undefined) {
        queryClient.setQueryData(
          ["conversation", context.userId],
          context.previousMessages
        );
      }
    },

    onSettled: (_data, _error, variables) => {
  queryClient.invalidateQueries({
    queryKey: ["conversation", variables.userId],
  });

  queryClient.invalidateQueries({
    queryKey: ["getDm"],
  });
},
  });
};