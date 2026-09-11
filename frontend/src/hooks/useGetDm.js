import { useQuery } from "@tanstack/react-query";
import { getDm } from "../api/sendDm";

export const useGetDm = () => {
  return useQuery({
    queryKey: ["getDm"],
    queryFn: getDm,
  });
};
