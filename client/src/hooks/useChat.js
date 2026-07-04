import { useState, useCallback } from "react";
import * as chatService from "../services/chatService";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const ask = useCallback(async (question, documentIds) => {
    setLoading(true);
    setError(null);

    setMessages((prev) => [...prev, { role: "user", content: question }]);

    try {
      const { data } = await chatService.askQuestion({ question, documentIds });
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer, sources: data.sources },
      ]);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to get answer";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, loading, error, ask, clear };
};
