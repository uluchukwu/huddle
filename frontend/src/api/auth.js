import { apiRequest } from "./client";

export const loginUser = ({email, password}) => {
    return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({email, password})
    })
}

export const registerUser = ({name, email, password}) => {
    return apiRequest("/auth/register",{
        method: "POST",
        body: JSON.stringify({name, email, password})
    })
}

export const currentUser = () => {
return apiRequest("/auth/me", {
    requiresAuth: true
})
}

export const requestPasswordReset = ({email}) => {
    return apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({email})
    })
}

export const resetPassword = ({token, password}) => {
    return apiRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({token, password})
    })
}