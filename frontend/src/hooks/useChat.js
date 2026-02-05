import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../api/client";

export function useChat(userId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pendingLeaveForm, setPendingLeaveForm] = useState(null);
  const bottomRef = useRef(null);

  // Load chat history when user changes
  useEffect(() => {
    if (!userId) return;
    setMessages([]);
    setPendingLeaveForm(null);
    api
      .getChatHistory(userId)
      .then((history) => {
        const mapped = history.map((m) => {
          const meta = m.meta_info ? JSON.parse(m.meta_info) : null;
          return {
            id: m.id,
            role: m.role,
            content: m.content,
            leaveForm: meta?.leave_form || null,
            intent: meta?.intent || null,
            createdAt: m.created_at,
          };
        });
        setMessages(mapped);
      })
      .catch(console.error);
  }, [userId]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || !userId) return;

      // Optimistic user message
      const userMsg = {
        id: Date.now(),
        role: "user",
        content: text,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);

      try {
        const res = await api.sendMessage(userId, text);
        const assistantMsg = {
          id: Date.now() + 1,
          role: "assistant",
          content: res.reply,
          intent: res.intent,
          leaveForm: res.leave_form || null,
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantMsg]);

        if (res.leave_form) {
          setPendingLeaveForm(res.leave_form);
        }
      } catch (err) {
        const errorMsg = {
          id: Date.now() + 1,
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        setLoading(false);
      }
    },
    [userId]
  );

  const confirmLeave = useCallback(
    async (formData) => {
      if (!userId) return;
      try {
        await api.applyLeave({ employee_id: userId, ...formData });
        setPendingLeaveForm(null);
        const successMsg = {
          id: Date.now(),
          role: "assistant",
          content:
            "Your leave application has been submitted successfully! Your manager will review it shortly.",
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, successMsg]);
      } catch (err) {
        const errorMsg = {
          id: Date.now(),
          role: "assistant",
          content: "Failed to submit leave application. Please try again.",
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, errorMsg]);
      }
    },
    [userId]
  );

  const cancelLeave = useCallback(() => {
    setPendingLeaveForm(null);
    const cancelMsg = {
      id: Date.now(),
      role: "assistant",
      content: "No problem! The leave application has been cancelled. Let me know if you need anything else.",
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, cancelMsg]);
  }, []);

  return {
    messages,
    loading,
    pendingLeaveForm,
    sendMessage,
    confirmLeave,
    cancelLeave,
    bottomRef,
  };
}
