import { apiRequest } from "./client";

export const createNewChannel = ({ name }) => {
  return apiRequest("/channels", {
    method: "POST",
    requiresAuth: true,
    body: JSON.stringify({ name }),
  });
};

export const getChannels = () => {
  return apiRequest("/channels", {
    requiresAuth: true,
  });
};

export const joinChannel = (channelId) => {
  return apiRequest(`/channels/${channelId}/join`, {
    method: "POST",
    requiresAuth: true,
  });
};
