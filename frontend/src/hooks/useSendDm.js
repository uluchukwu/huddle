import { useMutation } from "@tanstack/react-query";
import { sendDm } from "../api/sendDm";


export const useSendDm = () => {
    return useMutation({
        mutationFn: ({userId, text}) => sendDm(userId, {text})
    })
}