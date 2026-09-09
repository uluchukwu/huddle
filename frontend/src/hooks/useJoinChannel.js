import { useMutation } from "@tanstack/react-query";
import { joinChannel } from "../api/channels";

export const useJoinChannel = () => {
  return useMutation({
    mutationFn: joinChannel,
  });
};
