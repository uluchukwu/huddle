import { apiRequest } from "./client";

export const sendMessage = (channelId, { text }) => {
  return apiRequest(`/channels/${channelId}/messages`, {
    method: "POST",
    requiresAuth: true,
    body: JSON.stringify({ text }),
  });
};


export const getMessages = (channelId, since) => {
    let endpoint = `/channels/${channelId}/messages`
    if (since) {
        endpoint += `?since=${encodeURIComponent(since)}`
    }
    return apiRequest(endpoint, {
        requiresAuth: true
    })
}