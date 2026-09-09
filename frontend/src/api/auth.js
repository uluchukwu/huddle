import { apiRequest } from "./client";

export const loginUser = (data) => {
    return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(data)
    })
}

export const registerUser = (data) => {
    return apiRequest("/auth/register",{
        method: "POST",
        body: JSON.stringify(data)
    })
}

export const currentUser = () => {
return apiRequest("/auth/me", {
    requiresAuth: true
})
}