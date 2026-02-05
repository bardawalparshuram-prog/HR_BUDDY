const BASE_URL = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Request failed");
  }
  return res.json();
}

export const api = {
  // Chat
  sendMessage: (userId, message) =>
    request("/api/chat", {
      method: "POST",
      body: JSON.stringify({ user_id: userId, message }),
    }),
  getChatHistory: (userId) => request(`/api/chat/history?user_id=${userId}`),

  // Leave
  applyLeave: (data) =>
    request("/api/leave/apply", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getLeaveStatus: (employeeId) =>
    request(`/api/leave/status?employee_id=${employeeId}`),

  // Manager
  getPendingLeaves: (managerId) =>
    request(`/api/manager/pending?manager_id=${managerId}`),
  reviewLeave: (data) =>
    request("/api/manager/review", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // Users
  getUsers: () => request("/api/users"),
};
