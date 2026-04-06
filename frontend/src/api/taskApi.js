import api from "./http";

const toQueryString = (params) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) query.append(key, value);
  });
  return query.toString();
};

export const taskApi = {
  async getTasks(filters = {}) {
    const query = toQueryString(filters);
    const endpoint = query ? `/tasks?${query}` : "/tasks";
    const response = await api.get(endpoint);
    return response.data.data;
  },

  async createTask(payload) {
    const response = await api.post("/tasks", payload);
    return response.data.data;
  },

  async updateTask(taskId, payload) {
    const response = await api.put(`/tasks/${taskId}`, payload);
    return response.data.data;
  },

  async toggleTask(taskId) {
    const response = await api.patch(`/tasks/${taskId}/toggle`);
    return response.data.data;
  },

  async deleteTask(taskId) {
    await api.delete(`/tasks/${taskId}`);
  },

  async getDashboard() {
    const response = await api.get("/dashboard");
    return response.data.data;
  },
};
