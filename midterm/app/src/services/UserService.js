import http from "../http-common";
import { getTokenBearer } from "../utility/Utility";

export const getAll = () => {
    const token = getTokenBearer();
    console.log("📡 Fetching all users with token:", token); // Debugging log
    return http.get("/users", {
        headers: { Authorization: token } // Include the token in the request
    });
};

export const authenticate = (username, password) => {
    console.log("🔑 Authenticating user:", username);
    return http.post("/auth/login", { username, password });
};

export const signUp = (firstName, lastName, username, password) => {
    console.log("📝 Registering new user:", { firstName, lastName, username });
    return http.post("/auth/signup", { firstName, lastName, username, password });
};

export default {
    getAll,
    authenticate,
    signUp,
};
