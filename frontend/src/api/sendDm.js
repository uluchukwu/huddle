import { apiRequest } from "./client";

export const sendDm = ( userId, {text }) => {
  return apiRequest(`/dms/${userId}`, {
    method: "POST",
    requiresAuth: true,
    body: JSON.stringify({ text }),
  });
};

export const getDm = () => {
  return apiRequest(`/dms`, {
    requiresAuth: true,
  });
};

export const dmConversation = (userId, since) => {
    let endpoint = `/dms/${userId}`
    if (since) {
        endpoint += `?since=${encodeURIComponent(since)}`
    }
    return apiRequest(endpoint, {
        requiresAuth: true
    })

}
