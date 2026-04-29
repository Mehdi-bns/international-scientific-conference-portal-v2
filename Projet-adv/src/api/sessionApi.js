import httpClient from "./httpClient";

export const sessionApi = {
  getSessions: async (params = {}) => {
    const { data } = await httpClient.get("/admin/sessions", { params });
    return data;
  },

  createSession: async (payload) => {
    const { data } = await httpClient.post("/admin/sessions", payload);
    return data;
  },

  updateSession: async (id, payload) => {
    const { data } = await httpClient.put(`/admin/sessions/${id}`, payload);
    return data;
  },

  deleteSession: async (id) => {
    const { data } = await httpClient.delete(`/admin/sessions/${id}`);
    return data;
  },
};
