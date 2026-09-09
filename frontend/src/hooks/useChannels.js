import { useQuery } from "@tanstack/react-query";
import { getChannels } from "../api/channels";

export const useChannels = () => {
  return useQuery({
    queryKey: ["channels"],
    queryFn: getChannels,
  });
};
