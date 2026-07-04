import api from "./api";

export const askQuestion = (data) => api.post("/chat/ask", data);
export const getChatHistory = (params) => api.get("/chat/history", { params });
export const deleteChat = (id) => api.delete(`/chat/${id}`);
