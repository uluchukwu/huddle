import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNewChannel } from "../api/channels";

export const useCreateChannel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createNewChannel,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["channels"],
      }),
  });
};
